import { makeDir, writingFiles } from "../index.js";
import { describe, it, mock, before, afterEach, after, } from "node:test";
import assert from "node:assert";

describe("\n ------- Unit testing node-1 -------\n\n", function(){
  before(() => {
    console.log('  Start testing....');
  });

  after(() => {
    console.log('  Finish testing.');
  });

  const artist = [
    "Avenged Sevenfold",
    "Linkin Park",
    "Of mice & men"
  ];

  describe('\n   Make directory test', async function(){
    it('Array artist as a parameters must be an array', async function(){
      await assert.rejects(() => makeDir('["Artist a"]'), {message:`*Array artist must be an array`});
    });
    it('Array artist as a parameters can not be empty array', async function(){
      await assert.rejects(() => makeDir([]), {message:`*Array artist can not be empty`});
    });

    it('Should returning true', async function(){
      assert.equal(await makeDir(artist), true);
    });

  });

  describe('\n   Make file test', async function(){
    it('Array artist as a parameters must be an array', async function(){
      const makeDir = mock.fn( async () => true);
      await assert.rejects(() => writingFiles('["Artist a"]', makeDir), {message:`*Array artist must be an array`});
    });
    it('Array artist as a parameters can not be empty array', async function(){
      const makeDir = mock.fn( async () => true);
      await assert.rejects(() => writingFiles([], makeDir), {message:`*Array artist can not be empty`});
    });

    it('Should returning true', async function(){
      const makeDir = mock.fn( async () => true);
      assert.equal(await writingFiles(artist, makeDir), true);
    });
  });

});
