const fs = require("node:fs")


const musicList = [
    {
        id:1,
        artist:"Avenged Sevenfold",
        song:"Afterlife"
    },
    {
        id:2,
        artist:"Avenged Sevenfold",
        song:"Nightmare"
    },
    {
        id:3,
        artist:"Avenged Sevenfold",
        song:"This means war"
    },
    {
        id:4,
        artist:"Avenged Sevenfold",
        song:"Hail to the king"
    },
    {
        id:5,
        artist:"Avenged Sevenfold",
        song:"Waking the fallen"
    },
        {
        id:6,
        artist:"Linkin Park",
        song:"Peppercut"
    },
    {
        id:7,
        artist:"Linkin Park",
        song:"Somewhere I belong"
    },
    {
        id:8,
        artist:"Linkin Park",
        song:"Giving up"
    },
    {
        id:9,
        artist:"Linkin Park",
        song:"Breaking the habit"
    },
    {
        id:10,
        artist:"Linkin Park",
        song:"In the end"
    },
        {
        id:11,
        artist:"Of mice & men",
        song:"Ben Throw"
    },
    {
        id:12,
        artist:"Of mice & men",
        song:"My understanding"
    },
    {
        id:13,
        artist:"Of mice & men",
        song:"Would you still be there"
    },
    {
        id:14,
        artist:"Of mice & men",
        song:"Timeless"
    },
    {
        id:15,
        artist:"Of mice & men",
        song:"Bone Breaker"
    }
]

let files = musicList.map((item) => {
    return `${item.artist} - ${item.song}`
})

files.forEach((item) => {
    fs.writeFile(`${item}.mp3`, "utf-8", function(err){
        if(!err){
            console.log('Berhasil buat file')
        } else{
            console.log('Error :' + err)
        }
    })
})
