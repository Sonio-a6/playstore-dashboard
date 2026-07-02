$csvPath = "googleplaystore.csv"
$outputPath = "stacked_data.js"

if (-not (Test-Path $csvPath)) {
    Write-Error "googleplaystore.csv not found!"
    exit
}

Write-Host "Importing CSV..."
$data = Import-Csv -Path $csvPath

Write-Host "Filtering and parsing records for Stacked Area Chart..."
$records = @()

foreach ($row in $data) {
    $app = $row.App
    $ratingStr = $row.Rating
    $cat = $row.Category
    $reviews = $row.Reviews
    $installs = $row.Installs
    $sizeStr = $row.Size
    $lastUpdated = $row.'Last Updated'

    if (-not $app -or -not $ratingStr -or -not $cat -or -not $reviews -or -not $installs -or -not $sizeStr -or -not $lastUpdated) {
        continue
    }

    $cat = $cat.Trim().ToUpper()

    if (-not ($cat.StartsWith('T') -or $cat.StartsWith('P'))) {
        continue
    }

    [double]$ratingVal = 0.0
    if (-not [double]::TryParse($ratingStr, [ref]$ratingVal) -or $ratingVal -lt 4.2 -or [double]::IsNaN($ratingVal)) {
        continue
    }

    if ($app -match '\d') {
        continue
    }

    [int]$revVal = 0
    if (-not [int]::TryParse($reviews, [ref]$revVal) -or $revVal -le 1000) {
        continue
    }

    $sizeStrClean = $sizeStr.Trim().ToLower()
    $sizeMb = 0.0
    $validSize = $false

    if ($sizeStrClean.EndsWith("m")) {
        $numStr = $sizeStrClean.Substring(0, $sizeStrClean.Length - 1)
        if ([double]::TryParse($numStr, [ref]$sizeMb)) {
            $validSize = $true
        }
    } elseif ($sizeStrClean.EndsWith("k")) {
        $numStr = $sizeStrClean.Substring(0, $sizeStrClean.Length - 1)
        [double]$sizeKb = 0
        if ([double]::TryParse($numStr, [ref]$sizeKb)) {
            $sizeMb = $sizeKb / 1024.0
            $validSize = $true
        }
    }

    if (-not $validSize -or $sizeMb -lt 20.0 -or $sizeMb -gt 80.0) {
        continue
    }

    $installsClean = $installs.Replace(',', '').Replace('+', '').Trim()
    [double]$instVal = 0
    if (-not [double]::TryParse($installsClean, [ref]$instVal)) {
        continue
    }

    $dateVal = $null
    try {
        $dateVal = [datetime]::Parse($lastUpdated)
    } catch {
        continue
    }

    $records += [PSCustomObject]@{
        App = $app
        Category = $cat
        Installs = $instVal
        Date = $dateVal
        MonthYear = $dateVal.ToString("yyyy-MM")
    }
}

Write-Host "Total matching records for Stacked Area: $($records.Count)"

$categories = $records | Select-Object -ExpandProperty Category -Unique | Sort-Object
Write-Host "Filtered categories: $($categories -join ', ')"

$allMonths = @()
$curr = Get-Date -Year 2014 -Month 1 -Day 1
$end = Get-Date -Year 2018 -Month 8 -Day 1

while ($curr -le $end) {
    $allMonths += $curr.ToString("yyyy-MM")
    $curr = $curr.AddMonths(1)
}

$grid = @{}
foreach ($cat in $categories) {
    foreach ($m in $allMonths) {
        $grid["${cat}_${m}"] = 0.0
    }
}

foreach ($r in $records) {
    $key = "$($r.Category)_$($r.MonthYear)"
    $grid[$key] = $grid[$key] + $r.Installs
}

$stackedData = @()

foreach ($cat in $categories) {
    $cumulativeInstalls = 0.0
    $prevCumulativeInstalls = 0.0

    foreach ($m in $allMonths) {
        $monthlyUpdates = $grid["${cat}_${m}"]
        $cumulativeInstalls += $monthlyUpdates

        $growthMoM = 0.0
        if ($prevCumulativeInstalls -gt 0) {
            $growthMoM = (($cumulativeInstalls - $prevCumulativeInstalls) / $prevCumulativeInstalls) * 100.0
        } elseif ($cumulativeInstalls -gt 0 -and $monthlyUpdates -gt 0) {
            $growthMoM = 100.0 
        }

        $stackedData += @{
            category = $cat
            month = $m
            installs = $cumulativeInstalls
            growthMoM = [math]::Round($growthMoM, 2)
        }

        $prevCumulativeInstalls = $cumulativeInstalls
    }
}

$json = ConvertTo-Json -InputObject $stackedData -Depth 5
$jsContent = "window.STACKED_DATA = $json;"
Set-Content -Path $outputPath -Value $jsContent -Encoding utf8

Write-Host "Successfully generated $outputPath with $($stackedData.Count) records."
