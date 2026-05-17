async function loadData(){

  const response = await fetch("data.json?t=" + Date.now())
  const data = await response.json()

  document.getElementById("header").style.backgroundImage = `url(${data.personalInfo.background})`

  document.getElementById("avatar").src = data.personalInfo.avatar
  document.getElementById("name").innerText = data.personalInfo.name
  document.getElementById("bio").innerText = data.personalInfo.bio

  const cards = document.getElementById("cards")

  cards.innerHTML = ""

  for(const card of data.cards){

    const div = document.createElement("div")
    div.className = "card"

    if(card.type === "text"){

      div.innerHTML = `
        <h2>${card.title}</h2>
        <p>${card.content}</p>
      `

    }

    if(card.type === "image"){

      div.innerHTML = `
        <h2>${card.title}</h2>
        <img src="${card.content}">
      `

    }

    if(card.type === "video"){

      div.innerHTML = `
        <h2>${card.title}</h2>
        <div>视频解析中...</div>
      `

      parseVideo(card.content).then(videoUrl=>{

        div.innerHTML = `
          <h2>${card.title}</h2>
          <video controls src="${videoUrl}"></video>
        `

      })

    }

    cards.appendChild(div)

  }

}

loadData()