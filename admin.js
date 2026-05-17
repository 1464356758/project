async function loadOldData(){
}

async function saveData(){

  const password = document.getElementById("password").value

  const response = await fetch("data.json")

  const oldData = await response.json()

  if(password !== oldData.password){

    alert("密码错误")

    return

  }

  const newData = {

    password: oldData.password,

    personalInfo:{

      name: document.getElementById("name").value,

      avatar: document.getElementById("avatar").value,

      background: document.getElementById("background").value,

      bio: document.getElementById("bio").value

    },

    cards: JSON.parse(document.getElementById("cards").value)

  }

  const text = JSON.stringify(newData,null,2)

  const blob = new Blob([text], { type: 'application/json' })

  const a = document.createElement('a')

  a.href = URL.createObjectURL(blob)

  a.download = 'data.json'

  a.click()

  document.getElementById("result").innerHTML = `
    <div style="color:lime">
      data.json 已下载<br><br>
      你现在需要：<br>
      1. 删除 Netlify 原来的 data.json<br>
      2. 上传新的 data.json<br>
      3. 网站立刻更新
    </div>
  `

}

loadOldData()