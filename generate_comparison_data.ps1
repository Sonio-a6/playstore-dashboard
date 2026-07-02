$csvPath = "googleplaystore.csv"
$outputPath = "comparison_data.js"

if (-not (Test-Path $csvPath)) {
    Write-Error "googleplaystore.csv not found!"
    exit
}

Write-Host "Importing CSV..."
$data = Import-Csv -Path $csvPath

function Parse-Size {
    param ($sizeStr)
    if (-not $sizeStr) { return 0.0 }
    $s = $sizeStr.Trim().ToLower()
    $sizeMb = 0.0

    if ($s.EndsWith("m")) {
        $numStr = $s.Substring(0, $s.Length - 1)
        if ([double]::TryParse($numStr, [ref]$sizeMb)) {
            return $sizeMb
        }
    } elseif ($s.EndsWith("k")) {
        $numStr = $s.Substring(0, $s.Length - 1)
        [double]$sizeKb = 0
        if ([double]::TryParse($numStr, [ref]$sizeKb)) {
            return ($sizeKb / 1024.0)
        }
    }
    return 0.0
}

function Parse-Installs {
    param ($installsStr)
    if (-not $installsStr) { return 0.0 }
    $clean = $installsStr.Replace(",", "").Replace("+", "").Trim()
    [double]$val = 0
    if ([double]::TryParse($clean, [ref]$val)) {
        return $val
    }
    return 0.0
}

function Parse-Price {
    param ($priceStr)
    if (-not $priceStr) { return 0.0 }
    $clean = $priceStr.Replace("$", "").Trim()
    [double]$val = 0
    if ([double]::TryParse($clean, [ref]$val)) {
        return $val
    }
    return 0.0
}

function Parse-Reviews {
    param ($reviewsStr)
    if (-not $reviewsStr) { return 0 }
    [int]$val = 0
    if ([int]::TryParse($reviewsStr, [ref]$val)) {
        return $val
    }
    return 0
}

Write-Host "Processing Task 5 (Grouped Bar)..."
$task5Records = @()

foreach ($row in $data) {
    $cat = $row.Category
    $ratingStr = $row.Rating
    $reviewsStr = $row.Reviews
    $installsStr = $row.Installs
    $sizeStr = $row.Size
    $lastUpdated = $row.'Last Updated'

    if (-not $cat -or -not $ratingStr -or -not $reviewsStr -or -not $installsStr -or -not $sizeStr -or -not $lastUpdated) {
        continue
    }

    $sizeMB = Parse-Size $sizeStr
    if ($sizeMB -lt 10.0) { continue }

    $dateVal = $null
    try {
        $dateVal = [datetime]::Parse($lastUpdated)
    } catch {
        continue
    }
    if ($dateVal.Month -ne 1) { continue }

    [double]$rating = 0.0
    if (-not [double]::TryParse($ratingStr, [ref]$rating) -or [double]::IsNaN($rating)) {
        continue
    }

    $reviews = Parse-Reviews $reviewsStr
    $installs = Parse-Installs $installsStr

    $task5Records += [PSCustomObject]@{
        Category = $cat.Trim().ToUpper()
        Rating = $rating
        Reviews = $reviews
        Installs = $installs
    }
}

$groupedT5 = $task5Records | Group-Object Category
$t5CategoryData = @()

foreach ($g in $groupedT5) {
    $catName = $g.Name
    $count = $g.Count

    $sumRating = 0.0
    $sumReviews = 0.0
    $sumInstalls = 0.0
    foreach ($item in $g.Group) {
        $sumRating += $item.Rating
        $sumReviews += $item.Reviews
        $sumInstalls += $item.Installs
    }

    $avgRating = $sumRating / $count

    if ($avgRating -lt 4.0) { continue }

    $t5CategoryData += [PSCustomObject]@{
        Category = $catName
        AvgRating = [math]::Round($avgRating, 2)
        TotalReviews = $sumReviews
        TotalInstalls = $sumInstalls
    }
}

$barChartData = $t5CategoryData | Sort-Object TotalInstalls -Descending | Select-Object -First 10
Write-Host "Task 5 top Categories: $(($barChartData.Category) -join ', ')"

Write-Host "Processing Task 6 (Dual-Axis)..."
$task6Records = @()

foreach ($row in $data) {
    $app = $row.App
    $cat = $row.Category
    $type = $row.Type
    $priceStr = $row.Price
    $installsStr = $row.Installs
    $androidVer = $row.'Android Ver'
    $sizeStr = $row.Size
    $contentRating = $row.'Content Rating'

    if (-not $app -or -not $cat -or -not $type -or -not $priceStr -or -not $installsStr -or -not $androidVer -or -not $sizeStr -or -not $contentRating) {
        continue
    }

    if ($app.Length -gt 30) { continue }

    $installs = Parse-Installs $installsStr
    if ($installs -lt 10000) { continue }

    $sizeMB = Parse-Size $sizeStr
    if ($sizeMB -le 15.0) { continue }

    if ($contentRating.Trim().ToLower() -ne "everyone") { continue }

    $ver = $androidVer.Trim()

    if ($ver -match '^[123]\.' -or $ver -match '^4\.0') {
        continue
    }

    $price = Parse-Price $priceStr
    $revenue = $price * $installs
    $isPaid = ($type.Trim().ToLower() -eq "paid" -or $price -gt 0)

    if ($isPaid -and $revenue -lt 10000) {
        continue
    }

    $task6Records += [PSCustomObject]@{
        App = $app
        Category = $cat.Trim().ToUpper()
        IsPaid = $isPaid
        Installs = $installs
        Revenue = $revenue
    }
}

$groupedT6 = $task6Records | Group-Object Category
$t6CategoryInstalls = @()
foreach ($g in $groupedT6) {
    $sum = 0.0
    foreach ($item in $g.Group) { $sum += $item.Installs }
    $t6CategoryInstalls += [PSCustomObject]@{
        Category = $g.Name
        TotalInstalls = $sum
    }
}

$top3Categories = ($t6CategoryInstalls | Sort-Object TotalInstalls -Descending | Select-Object -First 3).Category
Write-Host "Task 6 top 3 Categories: $($top3Categories -join ', ')"

$dualAxisData = @()

foreach ($cat in $top3Categories) {

    $freeApps = $task6Records | Where-Object { $_.Category -eq $cat -and -not $_.IsPaid }
    $avgInstallsFree = 0.0
    if ($freeApps.Count -gt 0) {
        $sumInst = 0.0
        foreach ($a in $freeApps) { $sumInst += $a.Installs }
        $avgInstallsFree = $sumInst / $freeApps.Count
    }

    $paidApps = $task6Records | Where-Object { $_.Category -eq $cat -and $_.IsPaid }
    $avgInstallsPaid = 0.0
    $avgRevenuePaid = 0.0
    if ($paidApps.Count -gt 0) {
        $sumInst = 0.0
        $sumRev = 0.0
        foreach ($a in $paidApps) {
            $sumInst += $a.Installs
            $sumRev += $a.Revenue
        }
        $avgInstallsPaid = $sumInst / $paidApps.Count
        $avgRevenuePaid = $sumRev / $paidApps.Count
    }

    $dualAxisData += @{
        category = $cat
        free = @{
            avgInstalls = [math]::Round($avgInstallsFree, 2)
            avgRevenue = 0.0
            appCount = $freeApps.Count
        }
        paid = @{
            avgInstalls = [math]::Round($avgInstallsPaid, 2)
            avgRevenue = [math]::Round($avgRevenuePaid, 2)
            appCount = $paidApps.Count
        }
    }
}

$barChartJson = ConvertTo-Json -InputObject $barChartData -Depth 5
$dualAxisJson = ConvertTo-Json -InputObject $dualAxisData -Depth 5

$jsContent = @"
window.BAR_CHART_DATA = $barChartJson;
window.DUAL_AXIS_DATA = $dualAxisJson;
"@

Set-Content -Path $outputPath -Value $jsContent -Encoding utf8
Write-Host "Successfully generated $outputPath."
