$csvPath = "googleplaystore.csv"
$outputPath = "timeline_data.js"

if (-not (Test-Path $csvPath)) {
    Write-Error "googleplaystore.csv not found!"
    exit
}

Write-Host "Importing CSV..."
$data = Import-Csv -Path $csvPath

Write-Host "Filtering and parsing records..."
$records = @()
$starts_with_ebc = @('E', 'C', 'B')

foreach ($row in $data) {
    $app = $row.App
    $cat = $row.Category
    $reviews = $row.Reviews
    $installs = $row.Installs
    $lastUpdated = $row.'Last Updated'

    if (-not $app -or -not $cat -or -not $reviews -or -not $installs -or -not $lastUpdated) {
        continue
    }

    $cat = $cat.Trim().ToUpper()

    if (-not ($cat.StartsWith('E') -or $cat.StartsWith('C') -or $cat.StartsWith('B'))) { continue }

    $appUpper = $app.ToUpper()
    if ($appUpper.StartsWith('X') -or $appUpper.StartsWith('Y') -or $appUpper.StartsWith('Z')) { continue }

    if ($appUpper.Contains('S')) { continue }

    [int]$revVal = 0
    if (-not [int]::TryParse($reviews, [ref]$revVal) -or $revVal -le 500) { continue }

    $installsClean = $installs.Replace(',', '').Replace('+', '').Trim()
    [double]$instVal = 0
    if (-not [double]::TryParse($installsClean, [ref]$instVal)) { continue }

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

Write-Host "Total matching records: $($records.Count)"

$categories = $records | Select-Object -ExpandProperty Category -Unique | Sort-Object

$minDate = ($records | Measure-Object Date -Minimum).Minimum
$maxDate = ($records | Measure-Object Date -Maximum).Maximum

$allMonths = @()
$curr = Get-Date -Year 2014 -Month 1 -Day 1
$end = Get-Date -Year 2018 -Month 8 -Day 1

while ($curr -le $end) {
    $allMonths += $curr.ToString("yyyy-MM")
    $curr = $curr.AddMonths(1)
}

Write-Host "Timeline range: $($allMonths[0]) to $($allMonths[-1]) ($($allMonths.Count) months)"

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

$timelineData = @()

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

        $timelineData += @{
            category = $cat
            month = $m
            installs = $cumulativeInstalls
            growthMoM = [math]::Round($growthMoM, 2)
        }

        $prevCumulativeInstalls = $cumulativeInstalls
    }
}

$json = ConvertTo-Json -InputObject $timelineData -Depth 5
$jsContent = "window.TIMELINE_DATA = $json;"
Set-Content -Path $outputPath -Value $jsContent -Encoding utf8

Write-Host "Successfully generated $outputPath with $($timelineData.Count) records."
