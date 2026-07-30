"use client";

import { useAppAuth } from "@/hooks/useAppAuth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Video as VideoIcon, Plus, Play, Loader2, Upload, AlertCircle, X, Sparkles, Database, Activity } from "lucide-react";
import VideoPlayer from "@/components/VideoPlayer";

interface VideoRecord {
  id: number;
  title: string;
  storage_cid: string;
  livepeer_playback_id: string | null;
  is_active: boolean;
}

export default function DashboardPage() {
  const { ready, authenticated, user, getAccessToken } = useAppAuth();
  const router = useRouter();
  const [videos, setVideos] = useState<VideoRecord[]>([]);
  const [loadingVideos, setLoadingVideos] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<VideoRecord | null>(null);
  
  // Playback states
  const [playbackUrl, setPlaybackUrl] = useState<string>("");
  const [loadingPlayback, setLoadingPlayback] = useState<boolean>(false);

  useEffect(() => {
    if (selectedVideo) {
      if (selectedVideo.livepeer_playback_id) {
        setLoadingPlayback(true);
        fetch(`https://livepeer.studio/api/playback/${selectedVideo.livepeer_playback_id}`)
          .then(res => res.json())
          .then(data => {
            const sources = data?.meta?.source;
            if (sources && Array.isArray(sources)) {
              const hlsSource = sources.find((s: any) => s.type === 'html5/application/vnd.apple.mpegurl' || s.hrn?.includes('HLS'));
              if (hlsSource) {
                setPlaybackUrl(hlsSource.url);
              } else if (sources.length > 0) {
                setPlaybackUrl(sources[0].url);
              } else {
                setPlaybackUrl(`https://gateway.pinata.cloud/ipfs/${selectedVideo.storage_cid}`);
              }
            } else {
              setPlaybackUrl(`https://gateway.pinata.cloud/ipfs/${selectedVideo.storage_cid}`);
            }
          })
          .catch(() => {
            setPlaybackUrl(`https://gateway.pinata.cloud/ipfs/${selectedVideo.storage_cid}`);
          })
          .finally(() => setLoadingPlayback(false));
      } else {
        setPlaybackUrl(`https://gateway.pinata.cloud/ipfs/${selectedVideo.storage_cid}`);
        setLoadingPlayback(false);
      }
    } else {
      setPlaybackUrl("");
    }
  }, [selectedVideo]);

  // Modal & form states
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  useEffect(() => {
    if (ready && !authenticated) {
      router.push("/");
    }
  }, [ready, authenticated, router]);

  const fetchCatalog = async () => {
    try {
      setLoadingVideos(true);
      const res = await fetch("http://127.0.0.1:8000/api/media/catalog");
      if (res.ok) {
        const data = await res.json();
        setVideos(data);
      }
    } catch (e) {
      console.error("Error fetching video catalog:", e);
    } finally {
      setLoadingVideos(false);
    }
  };

  const registerUser = async () => {
    if (!user?.wallet?.address) return;
    try {
      const token = await getAccessToken();
      await fetch("http://127.0.0.1:8000/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          wallet_address: user.wallet.address
        })
      });
    } catch (e) {
      console.error("Error registering user:", e);
    }
  };

  useEffect(() => {
    if (authenticated) {
      registerUser();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchCatalog();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated, user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('video/')) {
        setSelectedFile(file);
      } else {
        setErrorMsg("Please upload a valid video file.");
      }
    }
  };

  const handleRegisterVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !selectedFile) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg("");
      setUploadProgress("Uploading file to Livepeer and IPFS via backend...");

      const token = await getAccessToken();
      
      const uploadFormData = new FormData();
      uploadFormData.append("file", selectedFile);
      uploadFormData.append("title", newTitle);

      const registerRes = await fetch("http://127.0.0.1:8000/api/media/upload", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        },
        body: uploadFormData,
      });

      if (!registerRes.ok) {
        const errData = await registerRes.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to upload and register video.");
      }

      setNewTitle("");
      setSelectedFile(null);
      setShowModal(false);
      setUploadProgress("");
      fetchCatalog();
    } catch (e: unknown) {
      console.error("Error during upload/registration:", e);
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
      setErrorMsg(errorMessage);
      setUploadProgress("");
    } finally {
      setSubmitting(false);
    }
  };

  if (!ready || !authenticated) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950 text-zinc-400">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen flex-col font-sans transition-colors duration-1000 ${selectedVideo ? 'bg-black' : 'bg-zinc-950'} text-zinc-50 relative`}>
      
      {/* Dim Overlay when video is playing */}
      {selectedVideo && (
        <div className="absolute inset-0 z-0 bg-black/60 pointer-events-none transition-opacity duration-1000" />
      )}

      <main className="flex-1 py-12 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Active Video Player Hero (Cinematic Mode) */}
          {selectedVideo && (
            <div className="mb-16 relative">
              <div className="absolute -inset-4 bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse" />
              <div className="overflow-hidden rounded-[2rem] border border-primary/20 bg-black/50 p-8 backdrop-blur-2xl shadow-[0_0_80px_rgba(164,25,61,0.2)] animate-in fade-in zoom-in-95 duration-500">
                <div className="max-w-5xl mx-auto">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-3xl font-extrabold text-white flex items-center gap-4">
                        <span className="flex h-4 w-4 rounded-full bg-red-500 ring-4 ring-red-500/30 animate-pulse" />
                        {selectedVideo.title}
                      </h2>
                      <p className="text-zinc-400 mt-2 font-mono text-sm tracking-wide">CINEMATIC PLAYBACK</p>
                    </div>
                    <button 
                      onClick={() => setSelectedVideo(null)}
                      className="group flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all ring-1 ring-zinc-800 hover:ring-zinc-700"
                    >
                      <X className="h-5 w-5 transition-transform group-hover:rotate-90" />
                    </button>
                  </div>
                  
                  <div className="rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl bg-black aspect-video relative flex items-center justify-center">
                    {loadingPlayback || !playbackUrl ? (
                      <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    ) : (
                      <VideoPlayer src={playbackUrl} />
                    )}
                  </div>
                  
                  {/* Backend Storage Details Hidden for Cleaner UI */}
                </div>
              </div>
            </div>
          )}

          {/* Header Section */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-4 py-1.5 text-xs font-bold tracking-wide text-secondary uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Studio Workspace
              </div>
              <h1 className="text-5xl font-extrabold tracking-tight text-white font-sans">
                Content Library
              </h1>
            </div>

            <button
              onClick={() => {
                setErrorMsg("");
                setUploadProgress("");
                setShowModal(true);
              }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-primary px-6 py-4 text-sm font-bold text-white transition-all hover:bg-primary-hover hover:shadow-[0_0_30px_rgba(164,25,61,0.5)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <Plus className="h-5 w-5 transition-transform group-hover:rotate-90" />
              Upload Media
            </button>
          </div>
          
          {/* Bento Stats */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-12">
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><VideoIcon className="h-16 w-16" /></div>
              <p className="text-xs text-zinc-400 mb-2 font-medium tracking-wide uppercase">Total Assets</p>
              <p className="text-4xl font-extrabold text-white">{videos.length}</p>
            </div>
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden group hover:border-secondary/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Activity className="h-16 w-16" /></div>
              <p className="text-xs text-zinc-400 mb-2 font-medium tracking-wide uppercase">Active Streams</p>
              <p className="text-4xl font-extrabold text-white">{videos.filter(v => v.is_active).length}</p>
            </div>
          </div>

          {/* Videos Grid */}
          <div>
            {loadingVideos ? (
              <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : videos.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[2.5rem] border border-dashed border-zinc-800 bg-zinc-900/10 py-32 text-center backdrop-blur-sm">
                <div className="rounded-2xl bg-zinc-800/50 p-6 text-zinc-500 mb-6 ring-1 ring-zinc-700/50 shadow-inner">
                  <VideoIcon className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold text-white">Your library is empty</h3>
                <p className="mt-3 text-base text-zinc-400 max-w-md font-light">
                  Upload your first video to decentralize it across the IPFS and Livepeer networks instantly.
                </p>
                <button
                  onClick={() => setShowModal(true)}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-800 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-zinc-700 hover:ring-1 hover:ring-zinc-600"
                >
                  <Plus className="h-5 w-5" />
                  Add First Video
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {videos.map((vid) => (
                  <div
                    key={vid.id}
                    onClick={() => setSelectedVideo(vid)}
                    className="group relative cursor-pointer overflow-hidden rounded-[2rem] glass-panel p-1 backdrop-blur-xl transition-all hover:bg-zinc-900/80 hover:shadow-[0_10px_40px_rgba(164,25,61,0.15)] hover:-translate-y-1"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />
                    
                    <div className="relative bg-zinc-950/50 rounded-[1.8rem] h-full flex flex-col border border-zinc-800/50 group-hover:border-primary/20 transition-colors overflow-hidden">
                      {/* Thumbnail Area */}
                      <div className="relative w-full aspect-video bg-zinc-900 border-b border-zinc-800/50 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={`https://picsum.photos/seed/${vid.id}/600/340`} 
                          alt={vid.title}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                        
                        {/* Play overlay on hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                           <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 text-white shadow-[0_0_30px_rgba(164,25,61,0.6)] backdrop-blur-md transform scale-50 group-hover:scale-100 transition-transform duration-300">
                             <Play className="h-8 w-8 ml-1 fill-current" />
                           </div>
                        </div>
                        
                        {/* Status Badge Overlaid on Thumbnail */}
                        <div className="absolute top-4 left-4">
                           <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-green-400 ring-1 ring-inset ring-green-500/20 backdrop-blur-md shadow-lg">
                             <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                             Active
                           </span>
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="font-bold text-zinc-100 truncate group-hover:text-white text-lg mb-4">
                          {vid.title}
                        </h3>

                        {/* Backend Storage Details Hidden for Cleaner UI */}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Upload & Register Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
          
          <div className="relative w-full max-w-xl overflow-hidden rounded-[2.5rem] animate-in fade-in zoom-in-95 duration-300 shadow-[0_0_80px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-zinc-900 to-zinc-950 opacity-100"></div>
            
            <div className="relative rounded-[2.5rem] bg-zinc-950/80 p-10 border border-zinc-800/80 backdrop-blur-2xl">
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-8 right-8 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/80 text-zinc-500 hover:bg-zinc-800 hover:text-white transition-colors ring-1 ring-zinc-800"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-5 mb-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20 shadow-inner">
                  <Sparkles className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold text-white tracking-tight">Upload Media</h2>
                  <p className="text-sm text-zinc-400 mt-1 font-light">Mint to IPFS & Livepeer network</p>
                </div>
              </div>

              <form onSubmit={handleRegisterVideo} className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-zinc-300 mb-3 tracking-wide">Video Title</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Cinematic B-Roll 4K"
                      className="block w-full rounded-2xl border border-zinc-800 bg-black/50 px-5 py-4 text-lg text-zinc-100 placeholder-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-zinc-300 mb-3 tracking-wide">Source File</label>
                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-[2rem] transition-all duration-300 overflow-hidden bg-black/30 ${
                      isDragging 
                        ? 'border-primary bg-primary/5 shadow-[0_0_50px_rgba(164,25,61,0.2)]' 
                        : selectedFile 
                          ? 'border-green-500/50 bg-green-500/5' 
                          : 'border-zinc-800 hover:bg-zinc-900/50 hover:border-zinc-700'
                    }`}
                  >
                    <input
                      type="file"
                      required={!selectedFile}
                      accept="video/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex flex-col items-center justify-center space-y-4 pointer-events-none p-6 text-center">
                      {selectedFile ? (
                        <>
                          <div className="rounded-full bg-green-500/10 p-4 text-green-400 ring-1 ring-green-500/30">
                            <VideoIcon className="h-8 w-8" />
                          </div>
                          <div>
                            <p className="text-base font-bold text-green-400 truncate max-w-[300px]">{selectedFile.name}</p>
                            <p className="text-xs text-zinc-500 mt-1 font-mono">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className={`rounded-full p-4 transition-all duration-300 ${isDragging ? 'bg-primary/20 text-primary scale-110' : 'bg-zinc-900 text-zinc-500'}`}>
                            <Upload className="h-8 w-8" />
                          </div>
                          <div>
                            <p className="text-base font-medium text-zinc-300">
                              <span className="text-primary font-bold">Click to browse</span> or drag & drop
                            </p>
                            <p className="text-xs text-zinc-600 mt-2 font-mono">MP4, WebM, OGG up to 2GB</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status and Error Banners */}
                <div className="space-y-3">
                  {uploadProgress && (
                    <div className="flex items-center gap-4 rounded-2xl bg-primary/10 p-5 text-sm text-primary border border-primary/20 animate-in fade-in slide-in-from-bottom-2">
                      <Loader2 className="h-5 w-5 animate-spin shrink-0" />
                      <span className="font-semibold tracking-wide">{uploadProgress}</span>
                    </div>
                  )}

                  {errorMsg && (
                    <div className="flex items-center gap-4 rounded-2xl bg-red-500/10 p-5 text-sm text-red-400 border border-red-500/20 animate-in fade-in slide-in-from-bottom-2">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <span className="font-semibold tracking-wide">{errorMsg}</span>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting || (!selectedFile && !isDragging)}
                    className="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-primary py-5 text-lg font-bold text-white transition-all hover:bg-primary-hover hover:shadow-[0_0_30px_rgba(164,25,61,0.5)] disabled:opacity-50 disabled:hover:bg-primary disabled:hover:shadow-none overflow-hidden"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-6 w-6 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                        <Upload className="h-6 w-6" />
                        Upload & Mint to Network
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
