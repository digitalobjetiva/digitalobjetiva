Add-Type -AssemblyName System.Drawing

$source = ".\dparfum\img\logo.jpg"
$dest = ".\dparfum\img\logo-og-square.jpg"

$img = [System.Drawing.Image]::FromFile($source)
$w = $img.Width
$h = $img.Height

$canvasW = 800
$canvasH = 800

$bmp = New-Object System.Drawing.Bitmap($canvasW, $canvasH)
$graph = [System.Drawing.Graphics]::FromImage($bmp)
$graph.Clear([System.Drawing.Color]::White)

$maxDim = 700
$scale = [math]::Min($maxDim / $w, $maxDim / $h)
$newW = [int]($w * $scale)
$newH = [int]($h * $scale)

$posX = [int](($canvasW - $newW) / 2)
$posY = [int](($canvasH - $newH) / 2)

$graph.DrawImage($img, $posX, $posY, $newW, $newH)
$bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Jpeg)

$graph.Dispose()
$bmp.Dispose()
$img.Dispose()

Write-Host "Square OG image padded successfully!"
