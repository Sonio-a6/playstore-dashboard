$reviewsPath = "C:\Users\internship\googleplaystore_user_reviews.csv"
$csvPath = "C:\Users\internship\googleplaystore.csv"
$outputPath = "C:\Users\internship\data.js"

Write-Host "Processing user reviews dataset for Sentiment Subjectivity..."
$subjectivity = @{}
if (Test-Path $reviewsPath) {
    $reviews = Import-Csv -Path $reviewsPath
    foreach ($row in $reviews) {
        $app = $row.App
        $subjStr = $row.Sentiment_Subjectivity
        if ($app -and $subjStr -and $subjStr -ne "nan") {
            [double]$val = 0
            if ([double]::TryParse($subjStr, [ref]$val)) {
                if (-not $subjectivity.ContainsKey($app)) {
                    $subjectivity[$app] = [System.Collections.Generic.List[double]]::new()
                }
                $subjectivity[$app].Add($val)
            }
        }
    }
}

$avgSubjectivity = @{}
foreach ($app in $subjectivity.Keys) {
    $vals = $subjectivity[$app]
    if ($vals.Count -gt 0) {
        $sum = 0.0
        foreach ($v in $vals) { $sum += $v }
        $avgSubjectivity[$app] = $sum / $vals.Count
    }
}

Write-Host "Processing Google Play Store apps dataset..."
$appHashtable = @{}
$allowedCategories = [System.Collections.Generic.HashSet[string]]::new([string[]]@("GAME", "BEAUTY", "BUSINESS", "COMICS", "COMMUNICATION", "DATING", "ENTERTAINMENT", "SOCIAL", "EVENTS"), [System.StringComparer]::OrdinalIgnoreCase)

if (Test-Path $csvPath) {
    $apps = Import-Csv -Path $csvPath
    foreach ($row in $apps) {
        $appName = $row.App
        $ratingStr = $row.Rating
        $catStr = $row.Category
        $reviewsStr = $row.Reviews
        $installsStr = $row.Installs
        $sizeStr = $row.Size

        if (-not $appName -or -not $ratingStr -or -not $catStr -or -not $reviewsStr -or -not $installsStr -or -not $sizeStr) {
            continue
        }

        if ($appName.ToLower().Contains("s")) {
            continue
        }

        [double]$rating = 0
        if (-not [double]::TryParse($ratingStr, [ref]$rating) -or $rating -le 3.5 -or [double]::IsNaN($rating)) {
            continue
        }

        $category = $catStr.Trim().ToUpper()
        if (-not $allowedCategories.Contains($category)) {
            continue
        }

        [int]$reviews = 0
        if (-not [int]::TryParse($reviewsStr, [ref]$reviews) -or $reviews -le 500) {
            continue
        }

        $cleanedInstalls = $installsStr.Replace(",", "").Replace("+", "").Trim()
        [double]$installs = 0
        if (-not [double]::TryParse($cleanedInstalls, [ref]$installs) -or $installs -le 50000) {
            continue
        }

        $avgSubj = $null
        foreach ($key in $avgSubjectivity.Keys) {
            if ($key.Equals($appName, [System.StringComparison]::OrdinalIgnoreCase)) {
                $avgSubj = $avgSubjectivity[$key]
                break
            }
        }

        if ($null -eq $avgSubj -or $avgSubj -le 0.5) {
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

        if (-not $validSize) {
            continue
        }

        $appData = [PSCustomObject]@{
            App             = $appName
            Category        = $category
            Rating          = $rating
            Reviews         = $reviews
            SizeMB          = [Math]::Round($sizeMb, 2)
            Installs        = [int]$installs
            AvgSubjectivity = [Math]::Round($avgSubj, 4)
        }

        $foundKey = $null
        foreach ($key in $appHashtable.Keys) {
            if ($key.Equals($appName, [System.StringComparison]::OrdinalIgnoreCase)) {
                $foundKey = $key
                break
            }
        }

        if ($null -ne $foundKey) {
            if ($reviews -gt $appHashtable[$foundKey].Reviews) {
                $appHashtable[$foundKey] = $appData
            }
        } else {
            $appHashtable[$appName] = $appData
        }
    }
}

$filteredApps = $appHashtable.Values | ForEach-Object { $_ }

$json = ConvertTo-Json -InputObject $filteredApps -Compress
$jsContent = "window.PLAYSTORE_DATA = $json;"
Set-Content -Path $outputPath -Value $jsContent -Encoding utf8

Write-Host "Processing completed. $outputPath created with $($filteredApps.Count) unique matching apps."
