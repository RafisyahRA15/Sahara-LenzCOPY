'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'
import CursorGlow from '@/components/CursorGlow'

interface Client {
  id: string
  name: string
  whatsapp: string
  package_name: string
  session_date: string
  status: string
  token: string
}

interface Photo {
  id: string
  file_url: string
  file_type: 'selection' | 'final'
  is_selected: boolean
  original_filename?: string
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [inputPassword, setInputPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')

  const [clients, setClients] = useState<Client[]>([])
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  // State untuk Progress Bar & Persentase Upload
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0, percent: 0 })

  const [downloadingAll, setDownloadingAll] = useState(false)
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null)
  const [activeTabMenu, setActiveTabMenu] = useState<'active' | 'history'>('active')
  const [copiedLink, setCopiedLink] = useState(false)
  const [copiedPhotoId, setCopiedPhotoId] = useState<string | null>(null)

  // State untuk "Tempat Rahasia" (Secret Layer) di nama klien
  const [nameClickCount, setNameClickCount] = useState(0)
  const [isSecretDeleteUnlocked, setIsSecretDeleteUnlocked] = useState(false)

  const [newName, setNewName] = useState('')
  const [newWa, setNewWa] = useState('')
  const [newPackage, setNewPackage] = useState('Classic')
  const [newDate, setNewDate] = useState('')

  useEffect(() => {
    if (isAuthenticated) {
      fetchClients()
    }
  }, [isAuthenticated])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setPreviewPhoto(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setAuthError('')
    if (inputPassword === '251208') {
      setIsAuthenticated(true)
    } else {
      setAuthError('Password admin salah. Silakan coba lagi.')
      setInputPassword('')
    }
  }

  async function fetchClients() {
    const { data } = await supabase.from('clients').select('*').order('created_at', { ascending: false })
    if (data) setClients(data)
  }

  async function createClient(e: React.FormEvent) {
    e.preventDefault()
    const { data, error } = await supabase
      .from('clients')
      .insert([
        { name: newName, whatsapp: newWa, package_name: newPackage, session_date: newDate, status: 'Waiting for Selection' }
      ])
      .select()

    if (!error && data) {
      setNewName('')
      setNewWa('')
      setNewDate('')
      fetchClients()
      alert('Klien berhasil ditambahkan!')
    } else if (error) {
      alert('Gagal menambahkan klien: ' + error.message)
    }
  }

  async function selectClient(client: Client) {
    setSelectedClient(client)
    setNameClickCount(0)
    setIsSecretDeleteUnlocked(false)
    setCopiedLink(false)

    const { data } = await supabase.from('client_photos').select('*').eq('client_id', client.id)
    if (data) setPhotos(data)
  }

  function copyGalleryLink() {
    if (!selectedClient) return
    const url = `${window.location.origin}/gallery/${selectedClient.token}`
    navigator.clipboard.writeText(url)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2500)
  }

  // UPLOAD PARALEL: Mengunggah 5 file sekaligus secara bersamaan
  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>, fileType: 'selection' | 'final') {
    if (!selectedClient || !e.target.files || e.target.files.length === 0) return

    const files = Array.from(e.target.files)
    const totalFiles = files.length

    setUploading(true)
    setUploadProgress({ current: 0, total: totalFiles, percent: 0 })

    let completedCount = 0
    const concurrencyLimit = 5

    for (let i = 0; i < totalFiles; i += concurrencyLimit) {
      const chunk = files.slice(i, i + concurrencyLimit)

      await Promise.all(
        chunk.map(async (file) => {
          const rawOriginalName = file.name || `foto_${Date.now()}.jpg`
          const fileExt = rawOriginalName.substring(rawOriginalName.lastIndexOf('.')) || '.jpg'
          const uniqueStorageName = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}${fileExt}`
          const storagePath = `${selectedClient.id}/${uniqueStorageName}`

          const { error: uploadError } = await supabase.storage.from('client-uploads').upload(storagePath, file, {
            cacheControl: '3600',
            upsert: true,
          })

          if (!uploadError) {
            const { data: publicURLData } = supabase.storage.from('client-uploads').getPublicUrl(storagePath)
            const file_url = publicURLData.publicUrl

            await supabase.from('client_photos').insert([
              {
                client_id: selectedClient.id,
                file_url,
                file_type: fileType,
                is_selected: false,
                original_filename: rawOriginalName,
              },
            ])
          }

          completedCount++
          const calculatedPercent = Math.round((completedCount / totalFiles) * 100)
          setUploadProgress({ current: completedCount, total: totalFiles, percent: calculatedPercent })
        })
      )
    }

    setUploading(false)
    alert(`Selesai! ${totalFiles} foto berhasil diunggah.`)
    selectClient(selectedClient)
  }

  async function updateStatus(newStatus: string) {
    if (!selectedClient) return

    if (newStatus === 'Completed') {
      const confirmArsip = window.confirm(
        'Arsipkan klien ini? Perhatian: Data pesanan akan masuk ke History, dan semua foto di galeri web akan dihapus otomatis untuk menghemat penyimpanan Supabase.'
      )
      if (!confirmArsip) return

      const { data: clientPhotos } = await supabase.from('client_photos').select('file_url').eq('client_id', selectedClient.id)

      if (clientPhotos && clientPhotos.length > 0) {
        const filePaths = clientPhotos
          .map((p) => {
            const parts = p.file_url.split('/client-uploads/')
            return parts[1] || ''
          })
          .filter(Boolean)

        if (filePaths.length > 0) {
          await supabase.storage.from('client-uploads').remove(filePaths)
        }
      }

      await supabase.from('client_photos').delete().eq('client_id', selectedClient.id)
    }

    await supabase.from('clients').update({ status: newStatus }).eq('id', selectedClient.id)
    setSelectedClient({ ...selectedClient, status: newStatus })
    fetchClients()

    if (newStatus === 'Completed') {
      alert('Pesanan berhasil diarsipkan ke History dan penyimpanan dibersihkan!')
      setPhotos([])
    } else {
      alert(`Status berhasil diubah menjadi: ${newStatus}`)
    }
  }

  async function deleteClientPermanently() {
    if (!selectedClient) return

    const confirmDelete = window.confirm(
      `PERINGATAN KERAS: Apakah Anda yakin ingin menghapus data riwayat klien "${selectedClient.name}" secara permanen dari database? Tindakan ini tidak dapat dibatalkan.`
    )
    if (!confirmDelete) return

    const { error } = await supabase.from('clients').delete().eq('id', selectedClient.id)

    if (error) {
      alert('Gagal menghapus data klien: ' + error.message)
    } else {
      alert('Data klien berhasil dihapus permanen dari sistem.')
      setSelectedClient(null)
      setIsSecretDeleteUnlocked(false)
      setNameClickCount(0)
      fetchClients()
    }
  }

  async function downloadAllSelectedPhotos() {
    const selectedPhotos = photos.filter((p) => p.is_selected)
    if (selectedPhotos.length === 0) {
      alert('Belum ada foto yang dipilih oleh klien.')
      return
    }

    setDownloadingAll(true)
    alert(`Memulai pengunduhan ${selectedPhotos.length} foto pilihan klien.`)

    try {
      for (let i = 0; i < selectedPhotos.length; i++) {
        const photo = selectedPhotos[i]
        const response = await fetch(photo.file_url)
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = photo.original_filename || `pilihan_klien_${i + 1}.jpg`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
        await new Promise((resolve) => setTimeout(resolve, 300))
      }
      alert('Semua foto pilihan berhasil diunduh!')
    } catch (error) {
      console.error('Gagal download massal:', error)
      alert('Terjadi kendala saat mengunduh foto.')
    } finally {
      setDownloadingAll(false)
    }
  }

  function getCleanOriginalFilename(photo: Photo) {
    try {
      let fullName = photo.original_filename || 'foto_klien.jpg'
      fullName = decodeURIComponent(fullName)

      const lastDotIndex = fullName.lastIndexOf('.')
      let nameWithoutExt = lastDotIndex !== -1 ? fullName.substring(0, lastDotIndex) : fullName
      const ext = lastDotIndex !== -1 ? fullName.substring(lastDotIndex) : '.jpg'

      nameWithoutExt = nameWithoutExt
        .replace(/_copy.*$/gi, '')
        .replace(/_\d+x\d+.*/gi, '')
        .replace(/_compressed/gi, '')
        .replace(/_resized/gi, '')
        .replace(/_small/gi, '')

      return nameWithoutExt + ext
    } catch {
      return 'foto_klien.jpg'
    }
  }

  function copyFilename(photo: Photo) {
    const filename = getCleanOriginalFilename(photo)
    navigator.clipboard.writeText(filename)
    setCopiedPhotoId(photo.id)
    setTimeout(() => setCopiedPhotoId(null), 2000)
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-charcoal text-ivory flex items-center justify-center p-6 relative overflow-hidden film-grain">
        <CursorGlow />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[420px] h-[420px] opacity-[0.06]"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full text-gold animate-spin-slow" fill="none" stroke="currentColor" strokeWidth="0.7">
            <circle cx="100" cy="100" r="95" strokeDasharray="3 5" />
            <circle cx="100" cy="100" r="65" />
            <path d="M100 5 L125 75 M195 100 L125 125 M100 195 L75 125 M5 100 L75 75" />
          </svg>
        </div>

        <div className="relative z-10 max-w-md w-full bg-obsidian/85 backdrop-blur-xl p-8 md:p-10 border border-gold/30 text-center space-y-6 shadow-[0_25px_65px_rgba(0,0,0,0.7)] animate-fade-in-up">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-gold" />
          <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-gold" />
          <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-gold" />
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-gold" />

          <div>
            <img src="/logo.png" alt="SAHARA LENZ" className="h-14 w-auto mx-auto mb-4 opacity-90" />
            <p className="text-gold uppercase tracking-[0.35em] text-[10px] mb-2">
              SAHARA LENZ SECURE AREA
            </p>
            <h1 className="text-2xl md:text-3xl font-serif uppercase tracking-wider">
              Studio Command Center
            </h1>
          </div>

          {authError && (
            <div className="p-3 border border-rose-500/40 bg-rose-950/40 text-rose-200 text-xs">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Masukkan Password Admin"
                value={inputPassword}
                onChange={(e) => setInputPassword(e.target.value)}
                required
                className="w-full bg-charcoal/90 border border-gold/35 p-3.5 pr-16 text-ivory text-center tracking-[0.25em] text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest text-gold/75 hover:text-gold"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <button
              type="submit"
              className="btn-shimmer w-full bg-gold text-charcoal py-3.5 uppercase tracking-[0.25em] text-xs font-semibold hover:bg-ivory transition-all"
            >
              Masuk Dashboard
            </button>
          </form>

          <Link
            href="/"
            className="inline-block text-[11px] uppercase tracking-[0.22em] text-sand/60 hover:text-gold transition-colors"
          >
            &larr; Kembali ke Website Utama
          </Link>
        </div>
      </main>
    )
  }

  const activeClients = clients.filter((c) => c.status !== 'Completed')
  const historyClients = clients.filter((c) => c.status === 'Completed')
  const waitingCount = activeClients.filter((c) => c.status === 'Waiting for Selection').length
  const publishedCount = activeClients.filter((c) => c.status === 'Final Published').length

  const baseDisplayed = activeTabMenu === 'active' ? activeClients : historyClients
  const displayedClients = baseDisplayed.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.package_name.toLowerCase().includes(searchQuery.toLowerCase())
  )
  const selectedPhotosByClient = photos.filter((p) => p.is_selected)

  return (
    <main className="min-h-screen bg-charcoal text-ivory p-4 md:p-8 relative overflow-hidden film-grain">
      <CursorGlow />
      <div className="max-w-7xl mx-auto relative z-10 space-y-6">
        {/* TOP HEADER */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gold/25 pb-5">
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="SAHARA LENZ" className="h-12 w-auto object-contain" />
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-gold uppercase tracking-[0.3em] text-[10px]">
                  SAHARA LENZ • ADMIN WORKSPACE
                </p>
              </div>
              <h1 className="text-2xl md:text-3xl font-serif tracking-wide">
                Dashboard Pengelolaan Klien
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 border border-gold/30 bg-obsidian/60 text-[11px] uppercase tracking-[0.2em] text-sand hover:text-gold hover:border-gold transition"
            >
              Website Utama
            </Link>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 border border-rose-500/40 bg-rose-950/30 text-[11px] uppercase tracking-[0.2em] text-rose-300 hover:bg-rose-900/50 transition"
            >
              🔒 Lock
            </button>
          </div>
        </header>

        {/* STUDIO STATS BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 border border-gold/20 bg-obsidian/65 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/65">Klien Aktif</p>
            <p className="font-serif text-2xl md:text-3xl text-gold mt-1">{activeClients.length}</p>
          </div>
          <div className="p-4 border border-gold/20 bg-obsidian/65 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/65">Menunggu Seleksi</p>
            <p className="font-serif text-2xl md:text-3xl text-ivory mt-1">{waitingCount}</p>
          </div>
          <div className="p-4 border border-gold/20 bg-obsidian/65 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/65">Final Published</p>
            <p className="font-serif text-2xl md:text-3xl text-emerald-400 mt-1">{publishedCount}</p>
          </div>
          <div className="p-4 border border-gold/20 bg-obsidian/65 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/65">Arsip Selesai</p>
            <p className="font-serif text-2xl md:text-3xl text-sand mt-1">{historyClients.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* SISI KIRI: FORM & DAFTAR KLIEN */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-obsidian/70 backdrop-blur-md p-6 border border-gold/25 relative">
              <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-gold" />
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-gold" />
              <h2 className="text-lg font-serif mb-4 text-gold uppercase tracking-wider">
                + Tambah Klien Baru
              </h2>
              <form onSubmit={createClient} className="space-y-3.5 text-sm">
                <input
                  type="text"
                  placeholder="Nama Klien"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                  className="w-full bg-charcoal/90 border border-gold/30 p-2.5 text-xs text-ivory placeholder:text-sand/40 focus:outline-none focus:border-gold"
                />
                <input
                  type="text"
                  placeholder="Nomor WhatsApp (628...)"
                  value={newWa}
                  onChange={(e) => setNewWa(e.target.value)}
                  required
                  className="w-full bg-charcoal/90 border border-gold/30 p-2.5 text-xs text-ivory placeholder:text-sand/40 focus:outline-none focus:border-gold"
                />
                <select
                  value={newPackage}
                  onChange={(e) => setNewPackage(e.target.value)}
                  className="w-full bg-charcoal/90 border border-gold/30 p-2.5 text-xs text-ivory focus:outline-none focus:border-gold"
                >
                  <option value="Classic">Classic</option>
                  <option value="Premium">Premium</option>
                  <option value="Elite">Elite</option>
                  <option value="Exclusive">Exclusive</option>
                </select>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  required
                  className="w-full bg-charcoal/90 border border-gold/30 p-2.5 text-xs text-ivory focus:outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="btn-shimmer w-full bg-gold text-charcoal py-3 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-ivory transition-all"
                >
                  Buat Klien & Galeri
                </button>
              </form>
            </div>

            <div className="bg-obsidian/70 backdrop-blur-md p-6 border border-gold/25">
              <div className="flex border-b border-gold/20 mb-4 pb-3 gap-2">
                <button
                  onClick={() => {
                    setActiveTabMenu('active')
                    setSelectedClient(null)
                  }}
                  className={`flex-1 py-2 text-[11px] uppercase tracking-widest font-semibold transition-all ${
                    activeTabMenu === 'active'
                      ? 'bg-gold text-charcoal'
                      : 'text-sand/75 bg-charcoal/50 hover:text-gold'
                  }`}
                >
                  Aktif ({activeClients.length})
                </button>
                <button
                  onClick={() => {
                    setActiveTabMenu('history')
                    setSelectedClient(null)
                  }}
                  className={`flex-1 py-2 text-[11px] uppercase tracking-widest font-semibold transition-all ${
                    activeTabMenu === 'history'
                      ? 'bg-gold text-charcoal'
                      : 'text-sand/75 bg-charcoal/50 hover:text-gold'
                  }`}
                >
                  History ({historyClients.length})
                </button>
              </div>

              <input
                type="text"
                placeholder="Cari nama klien atau paket..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full mb-4 bg-charcoal/80 border border-gold/25 px-3 py-2 text-xs text-ivory placeholder:text-sand/40 focus:outline-none focus:border-gold"
              />

              <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                {displayedClients.length === 0 ? (
                  <p className="text-xs text-sand/50 text-center py-8 italic">Tidak ada data klien.</p>
                ) : (
                  displayedClients.map((client) => (
                    <div
                      key={client.id}
                      onClick={() => selectClient(client)}
                      className={`p-3.5 cursor-pointer border transition-all ${
                        selectedClient?.id === client.id
                          ? 'border-gold bg-gold/10 shadow-[0_0_20px_rgba(197,165,114,0.12)]'
                          : 'border-gold/10 bg-charcoal/50 hover:border-gold/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium text-sm text-ivory truncate">{client.name}</p>
                        <span className="text-[10px] font-mono text-gold/80 shrink-0">
                          {client.session_date}
                        </span>
                      </div>
                      <p className="text-[11px] text-sand/65 mt-1">
                        {client.package_name} •{' '}
                        <span
                          className={
                            client.status === 'Final Published'
                              ? 'text-emerald-400'
                              : client.status === 'Completed'
                              ? 'text-sand/70'
                              : 'text-gold'
                          }
                        >
                          {client.status}
                        </span>
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* SISI KANAN: DETAIL KLIEN */}
          <div className="lg:col-span-8 bg-obsidian/70 backdrop-blur-md p-6 md:p-8 border border-gold/25 space-y-6 relative">
            {selectedClient ? (
              <div>
                <div className="flex flex-col xl:flex-row justify-between items-start gap-4 pb-6 border-b border-gold/20 mb-6">
                  <div>
                    <h2
                      onClick={() => {
                        if (activeTabMenu === 'history') {
                          const next = nameClickCount + 1
                          setNameClickCount(next)
                          if (next >= 3) {
                            setIsSecretDeleteUnlocked(true)
                            alert('🔓 Akses hapus rahasia terbuka untuk klien ini.')
                          }
                        }
                      }}
                      className={`text-2xl md:text-3xl font-serif text-gold select-none ${
                        activeTabMenu === 'history' ? 'cursor-pointer' : ''
                      }`}
                    >
                      {selectedClient.name}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-sand/75 mt-2">
                      <span>
                        Paket: <strong className="text-ivory font-medium">{selectedClient.package_name}</strong>
                      </span>
                      <span>
                        Tanggal: <strong className="text-ivory font-medium">{selectedClient.session_date}</strong>
                      </span>
                      <span>
                        Status:{' '}
                        <strong className="text-gold font-medium">{selectedClient.status}</strong>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <a
                        href={`/gallery/${selectedClient.token}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 border border-gold/40 bg-charcoal/70 text-[11px] font-mono text-gold hover:bg-gold hover:text-charcoal transition"
                      >
                        ↗ Buka Galeri
                      </a>
                      <button
                        type="button"
                        onClick={copyGalleryLink}
                        className="px-3 py-1.5 border border-gold/40 bg-charcoal/70 text-[11px] uppercase tracking-wider text-ivory hover:border-gold transition"
                      >
                        {copiedLink ? '✓ Link Disalin' : '📋 Salin Link Galeri'}
                      </button>
                      {selectedClient.whatsapp && (
                        <a
                          href={`https://wa.me/${selectedClient.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 border border-emerald-500/40 bg-emerald-950/30 text-[11px] uppercase tracking-wider text-emerald-300 hover:bg-emerald-900/50 transition"
                        >
                          💬 Chat WA
                        </a>
                      )}
                    </div>

                    {isSecretDeleteUnlocked && (
                      <div className="mt-4">
                        <button
                          onClick={deleteClientPermanently}
                          className="bg-rose-950 text-rose-300 border border-rose-700 px-3.5 py-2 text-[11px] uppercase tracking-wider font-semibold hover:bg-rose-900 transition-all animate-pulse"
                        >
                          ⚠️ Hapus Permanen Klien Ini dari Database
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    {activeTabMenu === 'active' && (
                      <>
                        <button
                          onClick={downloadAllSelectedPhotos}
                          disabled={downloadingAll}
                          className="bg-emerald-600 text-white px-3.5 py-2 text-[11px] uppercase tracking-wider font-semibold hover:bg-emerald-500 transition disabled:opacity-60"
                        >
                          {downloadingAll ? 'Mengunduh...' : '📥 Download Pilihan'}
                        </button>
                        <button
                          onClick={() => updateStatus('Final Published')}
                          className="btn-shimmer bg-gold text-charcoal px-3.5 py-2 text-[11px] uppercase tracking-wider font-semibold hover:bg-ivory transition"
                        >
                          Publish Final
                        </button>
                        <button
                          onClick={() => updateStatus('Completed')}
                          className="bg-stone-700 text-ivory px-3.5 py-2 text-[11px] uppercase tracking-wider font-medium hover:bg-stone-600 transition"
                        >
                          Arsip (Selesai)
                        </button>
                      </>
                    )}
                    {activeTabMenu === 'history' && (
                      <span className="text-xs bg-emerald-950/60 text-emerald-300 px-3.5 py-2 border border-emerald-500/40 uppercase tracking-wider">
                        ✓ Pesanan Selesai
                      </span>
                    )}
                  </div>
                </div>

                {/* PANEL FOTO PILIHAN KLIEN */}
                <div className="mb-8 bg-charcoal/70 p-5 border border-gold/25">
                  <h3 className="text-[11px] uppercase tracking-[0.25em] text-gold mb-3 font-semibold">
                    Daftar Foto Pilihan Klien ({selectedPhotosByClient.length} Foto) — Siap Dicari di Master Asli
                  </h3>
                  {selectedPhotosByClient.length === 0 ? (
                    <p className="text-xs text-sand/50 italic">
                      Klien belum memilih foto atau belum ada foto selection yang dicentang.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                      {selectedPhotosByClient.map((photo, index) => {
                        const cleanName = getCleanOriginalFilename(photo)
                        const isCopied = copiedPhotoId === photo.id
                        return (
                          <div
                            key={photo.id}
                            className="flex items-center justify-between bg-obsidian/70 px-3.5 py-2.5 border border-gold/15 text-xs"
                          >
                            <div className="flex items-center gap-3 overflow-hidden">
                              <span className="text-gold font-mono">{index + 1}.</span>
                              <span className="text-ivory font-mono truncate max-w-xs sm:max-w-md" title={cleanName}>
                                {cleanName}
                              </span>
                            </div>
                            <button
                              onClick={() => copyFilename(photo)}
                              className={`px-3 py-1 text-[11px] uppercase tracking-wider transition-all font-medium shrink-0 ml-2 ${
                                isCopied
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-gold/15 hover:bg-gold text-gold hover:text-charcoal'
                              }`}
                            >
                              {isCopied ? '✓ Disalin' : '📋 Salin Nama Asli'}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                {activeTabMenu === 'active' && (
                  <>
                    {uploading && (
                      <div className="mb-6 p-4 bg-gold/10 border border-gold/40 space-y-2">
                        <div className="flex justify-between text-xs text-gold font-medium uppercase tracking-wider">
                          <span>Mengunggah Foto Secara Paralel...</span>
                          <span>
                            {uploadProgress.percent}% ({uploadProgress.current} dari {uploadProgress.total} foto)
                          </span>
                        </div>
                        <div className="w-full bg-obsidian h-2.5 rounded-full overflow-hidden border border-gold/25">
                          <div
                            className="bg-gradient-to-r from-gold to-gold-light h-full transition-all duration-300 ease-out"
                            style={{ width: `${uploadProgress.percent}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      <div className="border border-dashed border-gold/40 p-5 text-center bg-charcoal/50 hover:border-gold transition-colors">
                        <p className="text-xs mb-1 text-ivory font-medium uppercase tracking-wider">
                          Upload Foto Mentah (Selection)
                        </p>
                        <p className="text-[11px] text-sand/60 mb-3">Pilih banyak foto sekaligus</p>
                        <input
                          type="file"
                          multiple
                          onChange={(e) => handleFileUpload(e, 'selection')}
                          disabled={uploading}
                          className="text-xs text-sand file:mr-3 file:py-1.5 file:px-3 file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-charcoal hover:file:bg-ivory cursor-pointer"
                        />
                      </div>
                      <div className="border border-dashed border-gold/40 p-5 text-center bg-charcoal/50 hover:border-gold transition-colors">
                        <p className="text-xs mb-1 text-ivory font-medium uppercase tracking-wider">
                          Upload Foto Edit Final
                        </p>
                        <p className="text-[11px] text-sand/60 mb-3">Hasil akhir siap unduh klien</p>
                        <input
                          type="file"
                          multiple
                          onChange={(e) => handleFileUpload(e, 'final')}
                          disabled={uploading}
                          className="text-xs text-sand file:mr-3 file:py-1.5 file:px-3 file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-charcoal hover:file:bg-ivory cursor-pointer"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs uppercase tracking-[0.25em] text-gold">
                    Galeri Foto Klien ({photos.length})
                  </h3>
                  <span className="text-[11px] text-sand/60">Klik foto untuk preview</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[380px] overflow-y-auto pr-2">
                  {photos.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-sand/45 text-xs italic border border-gold/10 bg-charcoal/40">
                      Tidak ada foto di galeri.
                    </div>
                  ) : (
                    photos.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setPreviewPhoto(p.file_url)}
                        className={`relative overflow-hidden border-2 cursor-pointer group transition-all ${
                          p.is_selected
                            ? 'border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                            : 'border-gold/15 hover:border-gold'
                        }`}
                      >
                        <img
                          src={p.file_url}
                          alt="Gallery Item"
                          loading="lazy"
                          className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute bottom-1.5 left-1.5 right-1.5 flex justify-between items-center">
                          <span className="bg-obsidian/85 backdrop-blur-sm px-2 py-0.5 text-[10px] font-mono text-ivory border border-gold/20">
                            {p.file_type.toUpperCase()}
                          </span>
                          {p.is_selected && (
                            <span className="bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                              ✓ Dipilih
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-36 text-sand/50 space-y-2">
                <p className="font-serif text-2xl text-gold/70">Belum Ada Klien Dipilih</p>
                <p className="text-xs tracking-wider">
                  Pilih salah satu klien dari daftar Aktif atau History di sebelah kiri.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL LIGHTBOX PREVIEW */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 bg-obsidian/95 backdrop-blur-xl flex flex-col items-center justify-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[80vh] mb-5 flex items-center justify-center border border-gold/30 bg-black/50 p-2"
          >
            <img
              src={previewPhoto}
              alt="Preview Detail"
              className="max-w-full max-h-[74vh] object-contain"
            />
          </div>
          <div className="flex gap-4">
            <a
              href={previewPhoto}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="btn-shimmer bg-gold text-charcoal px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-ivory transition-all"
            >
              Download Foto Ini
            </a>
            <button
              onClick={() => setPreviewPhoto(null)}
              className="border border-gold/40 bg-charcoal text-ivory px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold hover:border-gold transition-all"
            >
              Tutup [ESC]
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
