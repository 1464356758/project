async function parseVideo(url){

  const api = "https://api.5ikf.top/api/jmp?dm=sy858&key=82743b1715e2496ed8b7b06454d7494e&url=" + encodeURIComponent(url)

  const response = await fetch(api)

  const data = await response.json()

  let videoUrl = data.data.playAddr

  videoUrl = videoUrl.replace(/\\\//g,"/")

  return videoUrl

}