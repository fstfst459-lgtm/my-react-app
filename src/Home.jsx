import { useState } from "react"
import Navbar from "./NAVBAR"

function Home() {

    const [maincard, setmaincard] = useState([
        { id: 1, img: "https://imgs.search.brave.com/ypY8dSjHgVfpqghxoyuD09XVFQdDQN96Ih8EazgcbuE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tb3Zp/ZWJvb3guY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI2LzA5/L01vdmllQm94LTEt/MTAyNHg1NjUud2Vi/cA" },
        { id: 2, img: "https://imgs.search.brave.com/ypY8dSjHgVfpqghxoyuD09XVFQdDQN96Ih8EazgcbuE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tb3Zp/ZWJvb3guY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI2LzA5/L01vdmllQm94LTEt/MTAyNHg1NjUud2Vi/cA" },
        { id: 3, img: "https://imgs.search.brave.com/0UU9DRieQp2T5b190rGm-t9tb9_T38qNRjOfPWPU5mA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tb3Zp/ZWJveHBoLmFwcC93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNi8w/OS9Nb3ZpZWJveC1B/UEstNzY4eDQzMi53/ZWJw" }
    ])

    const [allcards, setAllcards] = useState([
        {
            id: 1,
            img: "🎬",
            name: "Movie Box",
            date: "12/12/26",
            tags: "MOVIES",
            value1: true,
            download1: "Download 1",
            link1: "https://file.yuhvi.com/movieBox_v4.0.04.1112.03_(50020135)_Mod_V1.apk",
            value2: true,
            download2: "Download 2",
            link2: "https://file.yuhvi.com/movieBox_v4.0.04.1112.03_(50020135)_Mod_V2.apk",
            value3: true,
            download3: "Download 3",
            link3: "https://movies-box.org.in/file/MovieBox_v4.0.apk",
            value4: true,
            download4: "Download 4",
            link4: "https://movie-box.pk/file/MovieBox_v4.0.04.1119.03.apk",
            value5: true,
            download5: "Download 5",
            link5: "https://movieboxs.com.pk/file/MovieBox_v4.0.04.1119.03.apk",
            value6: true,
            download6: "Download 6",
            link6: "https://cloud.droidapks.com/MovieBox_v4.0.04.1127.03_(50020139)_Mod.apk"
        },
        {
            id: 2,
            img: "🎥",
            name: "NetMirror",
            date: "12/12/26",
            tags: "MOVIES",
            value1: false,
            value2: false,
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 3,
            img: "🍿",
            name: "Cine TV",
            date: "12/12/26",
            tags: "MOVIES",
            value1: true,
            download1: "Download 1",
            link1: "https://cinemaapk.in/apk/cinema-343-beta.apk",
            value2: false,
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 4,
            img: "🎵",
            name: "MetroList",
            date: "12/12/26",
            tags: "MUSIC",
            value1: true,
            download1: "Download 1",
            link1: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.1.0/Metrolist-izzy.apk",
            value2: true,
            download2: "Download 2",
            link2: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.1.0/Metrolist-Desktop-windows.zip",
            value3: true,
            download3: "Download 3",
            link3: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.0.0/Metrolist.apk",
            value4: true,
            download4: "Download 4",
            link4: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.0.0/Metrolist-Desktop-windows.zip",
            value5: true,
            download5: "Download 5",
            link5: "https://github.com/MetrolistGroup/Metrolist/releases/download/v13.7.0/Metrolist.apk",
            value6: false
        },
        {
            id: 5,
            img: "📺",
            name: "Castle",
            date: "12/12/26",
            tags: "MOVIES",
            value1: false,
            value2: false,
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 6,
            img: "▶️",
            name: "PlayzTV",
            date: "12/12/26",
            tags: "MOVIES",
            value1: true,
            download1: "Download 1",
            link1: "https://playztv-apk.pages.dev/playztv.apk",
            value2: true,
            download2: "Download 2",
            link2: "https://cloud.leeapks.com/PlayZ_TV_v2.5_(9)_Mod.apk",
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 7,
            img: "▶️",
            name: "YouTube",
            date: "12/12/26",
            tags: "MUSIC",
            value1: true,
            download1: "Download 1",
            link1: "https://file.yuhvi.com/youtube-premium_v21.47.483-an1.ca.apk",
            value2: true,
            download2: "Download 2",
            link2: "https://file.yuhvi.com/microg-6.1.3-an1.ca.apk",
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 8,
            img: "🎬",
            name: "Movie Box TV",
            date: "12/12/26",
            tags: "MOVIES",
            value1: true,
            download1: "Download 1",
            link1: "https://file.yuhvi.com/movieboxtv-premium_v1.1.11.0915.03-an1.ca.apk",
            value2: true,
            download2: "Download 2",
            link2: "https://cloud.droidapks.com/MovieBoxTV_v1.2.3.1113.03_(50040022)_Mod.apk",
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 9,
            img: "🎵",
            name: "Music",
            date: "12/12/26",
            tags: "MUSIC",
            value1: true,
            download1: "Download 1",
            link1: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.1.0/Metrolist-izzy.apk",
            value2: true,
            download2: "Download 2",
            link2: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.1.0/Metrolist-Desktop-windows.zip",
            value3: true,
            download3: "Download 3",
            link3: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.0.0/Metrolist.apk",
            value4: true,
            download4: "Download 4",
            link4: "https://github.com/MetrolistGroup/Metrolist/releases/download/v14.0.0/Metrolist-Desktop-windows.zip",
            value5: true,
            download5: "Download 5",
            link5: "https://github.com/MetrolistGroup/Metrolist/releases/download/v13.7.0/Metrolist.apk",
            value6: false
        },
        {
            id: 10,
            img: "📱",
            name: "Castle Mobile",
            date: "12/12/26",
            tags: "MOVIES",
            value1: true,
            download1: "Download 1",
            link1: "https://leeapk.com/0010-castle-mod-apk/",
            value2: false,
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 11,
            img: "📺",
            name: "Castle TV",
            date: "12/12/26",
            tags: "MOVIES",
            value1: true,
            download1: "Download 1",
            link1: "https://cloud.droidapks.com/Castle_for_TV_v1.1.6_(38)_Mod.apk",
            value2: false,
            value3: false,
            value4: false,
            value5: false,
            value6: false
        },
        {
            id: 12,
            img: "🍥",
            name: "Anime Salt",
            date: "12/12/26",
            tags: "ANIMES",
            value1: true,
            download1: "Download 1",
            link1: "https://file.animesalt.com.co/anime-salt-latest-v9.8-official(animesalt.com.co).apk",
            value2: false,
            value3: false,
            value4: false,
            value5: false,
            value6: false
        }
    ]);

    const [dupc, setdupc] = useState(allcards);


    function fil(a) {
        const movies = allcards.filter((c) => a == c.tags)
        setdupc(movies)
        const animes = allcards.filter((c) => a == c.tags)
        setdupc(animes)
        const music = allcards.filter((c) => a == c.tags)
        setdupc(music)
    }

    const [sliderd , setsd] = useState("flex")

    function search(a) {
        const searchs = allcards.filter((c) =>
            c.name.toLowerCase().includes(a.toLowerCase())
        );

        setdupc(searchs);
        

        (a == "" ? setsd("flex") : setsd("none")) 

    }

    


    const [activeDownload, setActiveDownload] = useState(null)

    function download(id) {
        setActiveDownload(activeDownload === id ? null : id)
    }
    return (

        <>
            <Navbar />
            <div className="btns">
                <button onClick={() => setdupc(allcards)} >ALL</button>
                <button onClick={() => fil("MOVIES")}>MOVIES</button>
                <button onClick={() => fil("ANIMES")}>ANIMES</button>
                <button onClick={() => fil("MUSIC")}>MUSIC</button>
            </div>

            <div>
                <input type="search" placeholder="search the apps" className="search" onChange={(e) => search(e.target.value)} />
            </div>


            <div className="imgs-slider" style={{ display: sliderd}}>
                {maincard.map((c) => (
                    <><img src={c.img} alt="" />
                        <button>INSTALL</button>
                    </>
                ))}
            </div>

            <h2 className="ALL-APPS" >{dupc.length === 0 ? "NO APPS FOUNDED" : allcards.length == dupc.length ? "ALL APPS" : "FOUNDED APPS"}</h2>

            {dupc.map(

                (c) => <div className="cards">
                    <p className="p-1">{c.img}</p>
                    <h4>{c.name}</h4>
                    <p className="p-2">{c.date}</p>

                    <button onClick={() => download(c.id)}>⬇️ Get</button>

                    <div>
                        {c.value1 && <a href={c.link1} style={{
                            display: activeDownload === c.id ? "block" : "none"
                        }} className="downloads">
                            {c.download1}
                        </a>}
                        {c.value2 && <a href={c.link2} style={{
                            display: activeDownload === c.id ? "block" : "none"
                        }} className="downloads">
                            {c.download2}
                        </a>}
                        {c.value3 && <a href={c.link3} style={{
                            display: activeDownload === c.id ? "block" : "none"
                        }} className="downloads">
                            {c.download3}
                        </a>}
                        {c.value4 && <a href={c.link4} style={{
                            display: activeDownload === c.id ? "block" : "none"
                        }} className="downloads">
                            {c.download4}
                        </a>}
                    </div>
                </div>


            )}

            <div
                style={{ height: "100px" }}></div>
        </>
    )
}

export default Home