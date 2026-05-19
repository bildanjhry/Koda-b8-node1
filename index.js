const fs = require("node:fs")
const mkdir = require('node:fs/promises');

const filePath = 'C:\\Users\\HP\\Music\\'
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
const artist = [
    "Avenged Sevenfold",
    "Linkin Park",
    "Of mice & men"
]

async function makeDir(artist){
    try{
        await artist.forEach((item) => {
           fs.mkdir(filePath+item, { recursive: true}, function(err) {
                if(err){
                    const error = new Error('Gagal buat directory.'+err)
                    throw error
                }
            })
        })
        return true;
    }catch(err){
        console.log(err)
        return false;
    }
}

async function writingFiles(artist, makeDir){
    const dirAvail = await makeDir(artist)

    if(dirAvail){
        try{
            musicList.forEach((item) => {
                fs.writeFile(`${filePath}\\${item.artist}\\${item.artist} - ${item.song}.mp3`, `${item}`, function(err){
                    if(err){
                        const error = new Error('Gagal buat file.' +err)
                        throw error
                    } 
                })
            })
        } catch(err) {
            console.log(err)
        }
    }

}

writingFiles(artist, makeDir)