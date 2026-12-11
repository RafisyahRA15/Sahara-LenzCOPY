'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'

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
  const [photoFilter, setPhotoFilter] = useState<'all' | 'selection' | 'final' | 'selected'>('all')
  const [showNewClientModal, setShowNewClientModal] = useState(false)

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
      if (e.key === 'Escape') {
        setPreviewPhoto(null)
        setShowNewClientModal(false)
      }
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
      setShowNewClientModal(false)
      await fetchClients()
      if (data[0]) selectClient(data[0])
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
    setPhotoFilter('all')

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

  function getWhatsAppShareUrl() {
    if (!selectedClient) return '#'
    const cleanPhone = selectedClient.whatsapp.replace(/[^0-9]/g, '')
    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    const text = encodeURIComponent(
      `Halo Kak ${selectedClient.name}! Berikut tautan galeri pribadi SAHARA LENZ untuk melihat dan memilih foto sesi Anda:\n${origin}/gallery/${selectedClient.token}`
    )
    return `https://wa.me/${cleanPhone}?text=${text}`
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
      <main className="min-h-screen bg-obsidian text-ivory flex items-center justify-center p-6 relative overflow-hidden">
        <div className="relative z-10 max-w-md w-full bg-charcoal p-8 md:p-10 border border-gold/30 text-center space-y-6 shadow-2xl animate-fade-in-up">
          <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-gold" />
          <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-gold" />

          <div>
            <img src="/logo.png" alt="SAHARA LENZ" className="h-14 w-auto mx-auto mb-4" />
            <p className="text-gold uppercase tracking-[0.35em] text-[10px] mb-2">
              SAHARA LENZ • ATELIER
            </p>
            <h1 className="text-2xl md:text-3xl font-serif uppercase tracking-wider text-gold-foil">
              Studio Command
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
                className="w-full bg-obsidian border border-gold/35 p-3.5 pr-16 text-ivory text-center tracking-[0.25em] text-sm focus:outline-none focus:border-gold"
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
              className="btn-shimmer w-full bg-gold text-obsidian py-3.5 uppercase tracking-[0.25em] text-xs font-semibold hover:bg-ivory transition-colors"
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

  const filteredPhotos = photos.filter((p) => {
    if (photoFilter === 'selection') return p.file_type === 'selection'
    if (photoFilter === 'final') return p.file_type === 'final'
    if (photoFilter === 'selected') return p.is_selected
    return true
  })

  const stepIndex =
    selectedClient?.status === 'Completed'
      ? 3
      : selectedClient?.status === 'Final Published'
      ? 2
      : 1

  return (
    <main className="min-h-screen bg-obsidian text-ivory p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* TOP COMMAND HEADER */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gold/20 pb-5">
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="SAHARA LENZ" className="h-11 w-auto object-contain" />
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <p className="text-gold uppercase tracking-[0.3em] text-[10px]">
                  SAHARA LENZ • STUDIO WORKSPACE
                </p>
              </div>
              <h1 className="text-2xl md:text-3xl font-serif tracking-wide text-gold-foil">
                Client & Gallery Command
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setShowNewClientModal(true)}
              className="btn-shimmer px-4 py-2 bg-gold text-obsidian text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-ivory transition-colors"
            >
              + Tambah Klien
            </button>
            <Link
              href="/"
              className="px-4 py-2 border border-gold/30 bg-charcoal text-[11px] uppercase tracking-[0.2em] text-sand hover:text-gold transition-colors"
            >
              Website
            </Link>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 border border-rose-500/40 bg-rose-950/30 text-[11px] uppercase tracking-[0.2em] text-rose-300 hover:bg-rose-900/50 transition-colors"
            >
              🔒 Lock
            </button>
          </div>
        </header>

        {/* STATS OVERVIEW */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 border border-gold/20 bg-charcoal">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/60">Klien Aktif</p>
            <p className="font-serif text-2xl md:text-3xl text-gold mt-1">{activeClients.length}</p>
          </div>
          <div className="p-4 border border-gold/20 bg-charcoal">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/60">Menunggu Seleksi</p>
            <p className="font-serif text-2xl md:text-3xl text-ivory mt-1">{waitingCount}</p>
          </div>
          <div className="p-4 border border-gold/20 bg-charcoal">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/60">Final Published</p>
            <p className="font-serif text-2xl md:text-3xl text-emerald-400 mt-1">{publishedCount}</p>
          </div>
          <div className="p-4 border border-gold/20 bg-charcoal">
            <p className="text-[10px] uppercase tracking-[0.25em] text-sand/60">Arsip Selesai</p>
            <p className="font-serif text-2xl md:text-3xl text-sand mt-1">{historyClients.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: CLIENT DIRECTORY */}
          <div className="lg:col-span-4 bg-charcoal p-5 border border-gold/20 flex flex-col">
            <div className="flex border-b border-gold/20 mb-4 pb-3 gap-2">
              <button
                onClick={() => {
                  setActiveTabMenu('active')
                  setSelectedClient(null)
                }}
                className={`flex-1 py-2 text-[11px] uppercase tracking-widest font-semibold transition-colors ${
                  activeTabMenu === 'active'
                    ? 'bg-gold text-obsidian'
                    : 'text-sand/75 bg-obsidian/60 hover:text-gold'
                }`}
              >
                Aktif ({activeClients.length})
              </button>
              <button
                onClick={() => {
                  setActiveTabMenu('history')
                  setSelectedClient(null)
                }}
                className={`flex-1 py-2 text-[11px] uppercase tracking-widest font-semibold transition-colors ${
                  activeTabMenu === 'history'
                    ? 'bg-gold text-obsidian'
                    : 'text-sand/75 bg-obsidian/60 hover:text-gold'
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
              className="w-full mb-4 bg-obsidian border border-gold/25 px-3 py-2.5 text-xs text-ivory placeholder:text-sand/40 focus:outline-none focus:border-gold"
            />

            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              {displayedClients.length === 0 ? (
                <p className="text-xs text-sand/50 text-center py-10 italic">Tidak ada data klien.</p>
              ) : (
                displayedClients.map((client) => (
                  <div
                    key={client.id}
                    onClick={() => selectClient(client)}
                    className={`p-3.5 cursor-pointer border transition-colors ${
                      selectedClient?.id === client.id
                        ? 'border-gold bg-gold/10'
                        : 'border-gold/10 bg-obsidian/70 hover:border-gold/45'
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

          {/* RIGHT: CLIENT WORKSPACE */}
          <div className="lg:col-span-8 bg-charcoal p-6 md:p-8 border border-gold/20 space-y-6">
            {selectedClient ? (
              <div>
                {/* CLIENT HEADER & ACTIONS */}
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
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-3.5">
                      <a
                        href={`/gallery/${selectedClient.token}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 border border-gold/40 bg-obsidian text-[11px] font-mono text-gold hover:bg-gold hover:text-obsidian transition-colors"
                      >
                        ↗ Buka Galeri
                      </a>
                      <button
                        type="button"
                        onClick={copyGalleryLink}
                        className="px-3 py-1.5 border border-gold/40 bg-obsidian text-[11px] uppercase tracking-wider text-ivory hover:border-gold transition-colors"
                      >
                        {copiedLink ? '✓ Link Disalin' : '📋 Salin Link'}
                      </button>
                      {selectedClient.whatsapp && (
                        <a
                          href={getWhatsAppShareUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 border border-emerald-500/40 bg-emerald-950/30 text-[11px] uppercase tracking-wider text-emerald-300 hover:bg-emerald-900/50 transition-colors"
                        >
                          💬 Kirim Link WA
                        </a>
                      )}
                    </div>

                    {isSecretDeleteUnlocked && (
                      <div className="mt-4">
                        <button
                          onClick={deleteClientPermanently}
                          className="bg-rose-950 text-rose-300 border border-rose-700 px-3.5 py-2 text-[11px] uppercase tracking-wider font-semibold hover:bg-rose-900 transition-colors"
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
                          className="bg-emerald-600 text-white px-3.5 py-2 text-[11px] uppercase tracking-wider font-semibold hover:bg-emerald-500 transition-colors disabled:opacity-60"
                        >
                          {downloadingAll ? 'Mengunduh...' : '📥 Download Pilihan'}
                        </button>
                        <button
                          onClick={() => updateStatus('Final Published')}
                          className="btn-shimmer bg-gold text-obsidian px-3.5 py-2 text-[11px] uppercase tracking-wider font-semibold hover:bg-ivory transition-colors"
                        >
                          Publish Final
                        </button>
                        <button
                          onClick={() => updateStatus('Completed')}
                          className="bg-stone-700 text-ivory px-3.5 py-2 text-[11px] uppercase tracking-wider font-medium hover:bg-stone-600 transition-colors"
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

                {/* INTERACTIVE STATUS PIPELINE STEPPER */}
                <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                  <div
                    className={`p-2.5 border text-[10px] uppercase tracking-widest ${
                      stepIndex >= 1
                        ? 'border-gold bg-gold/10 text-gold font-semibold'
                        : 'border-gold/15 text-sand/50'
                    }`}
                  >
                    01. Waiting Selection
                  </div>
                  <div
                    className={`p-2.5 border text-[10px] uppercase tracking-widest ${
                      stepIndex >= 2
                        ? 'border-emerald-500/60 bg-emerald-950/30 text-emerald-300 font-semibold'
                        : 'border-gold/15 text-sand/50'
                    }`}
                  >
                    02. Final Published
                  </div>
                  <div
                    className={`p-2.5 border text-[10px] uppercase tracking-widest ${
                      stepIndex >= 3
                        ? 'border-gold bg-gold/10 text-ivory font-semibold'
                        : 'border-gold/15 text-sand/50'
                    }`}
                  >
                    03. Archived
                  </div>
                </div>

                {/* PANEL FOTO PILIHAN KLIEN */}
                <div className="mb-6 bg-obsidian p-5 border border-gold/25">
                  <h3 className="text-[11px] uppercase tracking-[0.25em] text-gold mb-3 font-semibold">
                    Daftar Foto Pilihan Klien ({selectedPhotosByClient.length} Foto) — Siap Dicari di Master Asli
                  </h3>
                  {selectedPhotosByClient.length === 0 ? (
                    <p className="text-xs text-sand/50 italic">
                      Klien belum memilih foto atau belum ada foto selection yang dicentang.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-52 overflow-y-auto pr-2">
                      {selectedPhotosByClient.map((photo, index) => {
                        const cleanName = getCleanOriginalFilename(photo)
                        const isCopied = copiedPhotoId === photo.id
                        return (
                          <div
                            key={photo.id}
                            className="flex items-center justify-between bg-charcoal px-3.5 py-2 border border-gold/15 text-xs"
                          >
                            <div className="flex items-center gap-3 overflow-hidden">
                              <span className="text-gold font-mono">{index + 1}.</span>
                              <span className="text-ivory font-mono truncate max-w-xs sm:max-w-md" title={cleanName}>
                                {cleanName}
                              </span>
                            </div>
                            <button
                              onClick={() => copyFilename(photo)}
                              className={`px-3 py-1 text-[11px] uppercase tracking-wider transition-colors font-medium shrink-0 ml-2 ${
                                isCopied
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-gold/15 hover:bg-gold text-gold hover:text-obsidian'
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
                            className="bg-gold h-full transition-all duration-300 ease-out"
                            style={{ width: `${uploadProgress.percent}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="border border-dashed border-gold/40 p-5 text-center bg-obsidian/70 hover:border-gold transition-colors">
                        <p className="text-xs mb-1 text-ivory font-medium uppercase tracking-wider">
                          Upload Foto Mentah (Selection)
                        </p>
                        <p className="text-[11px] text-sand/60 mb-3">Pilih banyak foto sekaligus</p>
                        <input
                          type="file"
                          multiple
                          onChange={(e) => handleFileUpload(e, 'selection')}
                          disabled={uploading}
                          className="text-xs text-sand file:mr-3 file:py-1.5 file:px-3 file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-obsidian hover:file:bg-ivory cursor-pointer"
                        />
                      </div>
                      <div className="border border-dashed border-gold/40 p-5 text-center bg-obsidian/70 hover:border-gold transition-colors">
                        <p className="text-xs mb-1 text-ivory font-medium uppercase tracking-wider">
                          Upload Foto Edit Final
                        </p>
                        <p className="text-[11px] text-sand/60 mb-3">Hasil akhir siap unduh klien</p>
                        <input
                          type="file"
                          multiple
                          onChange={(e) => handleFileUpload(e, 'final')}
                          disabled={uploading}
                          className="text-xs text-sand file:mr-3 file:py-1.5 file:px-3 file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-obsidian hover:file:bg-ivory cursor-pointer"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* GALLERY FILTER TABS */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h3 className="text-xs uppercase tracking-[0.25em] text-gold">
                    Galeri Foto ({filteredPhotos.length})
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: 'Semua' },
                      { id: 'selection', label: 'Selection' },
                      { id: 'final', label: 'Final' },
                      { id: 'selected', label: 'Dipilih ✓' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setPhotoFilter(tab.id as typeof photoFilter)}
                        className={`px-2.5 py-1 text-[10px] uppercase tracking-wider border transition-colors ${
                          photoFilter === tab.id
                            ? 'border-gold bg-gold text-obsidian font-semibold'
                            : 'border-gold/25 text-sand/75 hover:border-gold'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[380px] overflow-y-auto pr-1">
                  {filteredPhotos.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-sand/45 text-xs italic border border-gold/10 bg-obsidian/50">
                      Tidak ada foto untuk filter ini.
                    </div>
                  ) : (
                    filteredPhotos.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setPreviewPhoto(p.file_url)}
                        className={`relative overflow-hidden border-2 cursor-pointer group ${
                          p.is_selected ? 'border-emerald-500' : 'border-gold/15 hover:border-gold'
                        }`}
                      >
                        <img
                          src={p.file_url}
                          alt="Gallery Item"
                          loading="lazy"
                          className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute bottom-1.5 left-1.5 right-1.5 flex justify-between items-center">
                          <span className="bg-obsidian/90 px-2 py-0.5 text-[10px] font-mono text-ivory border border-gold/20">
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
              <div className="text-center py-36 text-sand/50 space-y-3">
                <p className="font-serif text-2xl text-gold/80">Belum Ada Klien Dipilih</p>
                <p className="text-xs tracking-wider max-w-sm mx-auto">
                  Pilih salah satu klien dari daftar di sebelah kiri, atau klik{' '}
                  <strong className="text-gold">+ Tambah Klien</strong> di pojok kanan atas.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL TAMBAH KLIEN BARU */}
      {showNewClientModal && (
        <div
          onClick={() => setShowNewClientModal(false)}
          className="fixed inset-0 z-50 bg-obsidian/90 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-charcoal border border-gold/35 p-7 relative shadow-2xl"
          >
            <span className="absolute -top-px -left-px w-3.5 h-3.5 border-t-2 border-l-2 border-gold" />
            <span className="absolute -bottom-px -right-px w-3.5 h-3.5 border-b-2 border-r-2 border-gold" />

            <div className="flex justify-between items-center mb-5">
              <h2 className="font-serif text-2xl text-gold uppercase tracking-wider">
                Tambah Klien Baru
              </h2>
              <button
                onClick={() => setShowNewClientModal(false)}
                className="text-xs text-sand/70 hover:text-gold uppercase tracking-widest"
              >
                [ESC]
              </button>
            </div>

            <form onSubmit={createClient} className="space-y-4 text-sm">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-gold/80 mb-1.5">
                  Nama Klien
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Azka & Keluarga"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                  className="w-full bg-obsidian border border-gold/30 p-3 text-xs text-ivory placeholder:text-sand/35 focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-gold/80 mb-1.5">
                  Nomor WhatsApp
                </label>
                <input
                  type="text"
                  placeholder="628123456789"
                  value={newWa}
                  onChange={(e) => setNewWa(e.target.value)}
                  required
                  className="w-full bg-obsidian border border-gold/30 p-3 text-xs text-ivory placeholder:text-sand/35 focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-gold/80 mb-1.5">
                  Paket Foto
                </label>
                <select
                  value={newPackage}
                  onChange={(e) => setNewPackage(e.target.value)}
                  className="w-full bg-obsidian border border-gold/30 p-3 text-xs text-ivory focus:outline-none focus:border-gold"
                >
                  <option value="Classic">Classic</option>
                  <option value="Premium">Premium</option>
                  <option value="Elite">Elite</option>
                  <option value="Exclusive">Exclusive</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-gold/80 mb-1.5">
                  Tanggal Sesi
                </label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  required
                  className="w-full bg-obsidian border border-gold/30 p-3 text-xs text-ivory focus:outline-none focus:border-gold"
                />
              </div>
              <button
                type="submit"
                className="btn-shimmer w-full bg-gold text-obsidian py-3.5 uppercase tracking-[0.22em] text-xs font-semibold hover:bg-ivory transition-colors"
              >
                Buat Klien & Galeri
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL LIGHTBOX PREVIEW */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 bg-obsidian/95 flex flex-col items-center justify-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[80vh] mb-5 flex items-center justify-center border border-gold/30 bg-black p-2"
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
              className="btn-shimmer bg-gold text-obsidian px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-ivory transition-colors"
            >
              Download Foto Ini
            </a>
            <button
              onClick={() => setPreviewPhoto(null)}
              className="border border-gold/40 bg-charcoal text-ivory px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-semibold hover:border-gold transition-colors"
            >
              Tutup [ESC]
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
