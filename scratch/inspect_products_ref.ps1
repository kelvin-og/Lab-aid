Add-Type -AssemblyName System.Drawing

$imgFile = 'C:\Users\Feehi\.gemini\antigravity\brain\4a67690b-d2d8-48ce-82f9-14f14f1e374b\.user_uploaded\media_1794023165258_2b940b22.jpg'
$bmp = [System.Drawing.Bitmap]::new($imgFile)

Write-Host "Scanning left thumbnail vertical stack..."
# The vertical stack is around x=110 to 150
for ($y = 150; $y -lt 380; $y += 5) {
    $c = $bmp.GetPixel(130, $y)
    Write-Host "y=$y -> R=$($c.R) G=$($c.G) B=$($c.B)"
}

$bmp.Dispose()
