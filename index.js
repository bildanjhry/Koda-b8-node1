import fs from 'fs/promises';

const filePath = 'C:\\Users\\HP\\Music\\';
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
];
const artist = [
  "Avenged Sevenfold",
  "Linkin Park",
  "Of mice & men"
];

/**
 * Creating directory based on parameters artist.
 * 
 * This function:
 * - validates artist parameter
 * - creates directory for each artist name
 * - executes directory creation in parallel using Promise.all()
 * @async
 * 
 * @param {string[]} artist
 * Artist list
 *  
 * @throws {Error} If artist not an array
 * 
 * @throws {Error} If artist is empty array
 * 
 * @returns {Promise<boolean>}
 * Returinig Promise of boolean if succesfully created directory
 */
export async function makeDir(artist){
  try{
    if(!(Array.isArray(artist))){
      throw new Error(`*Array artist must be an array`);
    }
    if(artist.length < 1){
      throw new Error(`*Array artist can not be empty`);
    }
    await Promise.all(
      artist.map((item) => {
        return fs.mkdir(filePath + item, { recursive: true });
      })
    );
    return true;

  } catch(err) {
    throw new Error(err.message, { cause: err });
  }
};

/**
 * Creating file with mp3 extension.
 * 
 * This function:
 * - validates artist parameter
 * - call makeDir as callback function 
 * - creates file for each artist name and they songs
 * - executes file creation in parallel using Promise.all()
 * @async
 * 
 * @param {string[]} artist
 * Artist list
 *  
 * @throws {Error} If artist not an array
 * 
 * @throws {Error} If artist is empty array
 * 
 * @returns {Promise<boolean>}
 * Returining Promise of boolean if succesfully created cledirectory
 */
export async function writingFiles(artist, makeDir){
  try{
    if(!(Array.isArray(artist))){
      throw new Error(`*Array artist must be an array`);
    }
    if(artist.length < 1){
      throw new Error(`*Array artist can not be empty`);
    }
    await makeDir(artist);
        
    await Promise.all(
      musicList.map((item) => {
        return fs.writeFile(`${filePath}\\${item.artist}\\${item.artist} - ${item.song}.mp3`, `${item}`);
      })
    );
    return true;
  } catch(err) {
    throw new Error(err.message, { cause: err });
  }
}

writingFiles(artist, makeDir);