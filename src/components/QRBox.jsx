import { useRef, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { Download, Printer, Copy, Check } from 'lucide-react'

export default function QRBox({ plant, size = 200, showActions = true }) {
  const canvasRef = useRef(null)
  const [copied, setCopied] = useState(false)

  const link = `${window.location.origin}/plant/${plant.id}`

  function handleDownload() {
    const canvas = canvasRef.current?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = `qr-${slugify(plant.nama)}.png`
    a.click()
  }

  function handlePrint() {
    const canvas = canvasRef.current?.querySelector('canvas')
    if (!canvas) return
    const dataUrl = canvas.toDataURL('image/png')
    const printWindow = window.open('', '_blank', 'width=420,height=560')
    if (!printWindow) return
    printWindow.document.write(`
      <html>
        <head>
          <title>Cetak QR - ${escapeHtml(plant.nama)}</title>
          <style>
            body { font-family: sans-serif; text-align: center; padding: 40px 20px; }
            img { width: 260px; height: 260px; }
            h2 { margin-top: 20px; margin-bottom: 4px; }
            p { color: #555; margin-top: 0; font-style: italic; }
          </style>
        </head>
        <body>
          <img src="${dataUrl}" />
          <h2>${escapeHtml(plant.nama)}</h2>
          <p>${escapeHtml(plant.namaLatin || '')}</p>
          <script>window.onload = () => { window.print(); }</script>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API tidak tersedia; abaikan secara diam-diam.
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        ref={canvasRef}
        className="rounded-xl2 border border-stone-200 bg-white p-4 shadow-card"
      >
        <QRCodeCanvas
          value={link}
          size={size}
          bgColor="#FFFFFF"
          fgColor="#324430"
          level="M"
          marginSize={2}
        />
      </div>

      <p className="max-w-[240px] truncate font-body text-xs text-forest/55" title={link}>
        {link}
      </p>

      {showActions && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button onClick={handleDownload} className="btn-secondary py-2 text-xs">
            <Download size={14} /> PNG
          </button>
          <button onClick={handlePrint} className="btn-secondary py-2 text-xs">
            <Printer size={14} /> Cetak
          </button>
          <button onClick={handleCopy} className="btn-secondary py-2 text-xs">
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Tersalin' : 'Salin Link'}
          </button>
        </div>
      )}
    </div>
  )
}

function slugify(str = '') {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
