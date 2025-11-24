import { useState } from "react";

const GitFind = () => {

    const [username, setUsername] = useState("");
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)


    const searchUser = async () => {
        const name = username.trim()
        if (!name) {
            setError("enter username ")
            setUserData(null)
            return
        }

        setLoading(true)
        setError("");
        setUserData(null)

        try {
            const res = await fetch(`https://api.github.com/users/${encodeURIComponent(name)}`)
            if (!res.ok) throw new Error("User Not Found")

            const data = await res.json()
            setUserData(data)
        } catch (err) {
            setError(err.message)
        }
        setLoading(false)
    }


    return <>
        <div className="w-full max-w-2xl space-y-6">

            {/* HEADER */}
            <header className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-purple-300">Github User Finder </h1>
                <h3 className="text-purple-400 text-sm mt-2">Search and view GitHub user profiles in style </h3>
            </header>

            {/* SEARCH BAR */}
            <div className="flex items-center gap-2 bg-violet-950/40 rounded-lg p-2 focus-within:ring-2 focus-within:ring-purple-600 backdrop-blur-md">
                <input
                    type="text"
                    placeholder="Enter Github username... "
                    className="usernameinp flex-1 bg-transparent outline-none text-purple-100 placeholder-purple-300 px-3 py-2"
                    onChange={(e) => setUsername(e.target.value)}
                />

                <button
                    className="search bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-md text-sm font-medium transition"
                    onClick={searchUser}
                >
                    Search
                </button>
            </div>

            {/* LOADING */}
            {loading && (
                <p className="text-center text-purple-300/80 animate-pulse">Loading...</p>
            )}

            {/* ERROR */}
            {error && (
                <p className="text-red-400 text-center">{error}</p>
            )}

            {/* PROFILE CARD */}
            {userData && (
                <div
                    className="card bg-[#1c132b]/80 border border-purple-700/40 rounded-xl p-6 shadow-[0_0_25px_rgba(139,92,246,0.4)] flex flex-col sm:flex-row gap-6 backdrop-blur-md"
                    style={{
                        backgroundImage: "url('https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png')",
                        backgroundSize: "50px",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right bottom",
                        opacity: 0.98
                    }}
                >

                    <img
                        src={userData.avatar_url}
                        alt="User avatar"
                        className="w-24 h-24 rounded-full border-2 border-purple-500 object-cover shadow-lg"
                    />

                    <div className="flex-1 space-y-2">

                        <h2 className="text-2xl font-semibold text-purple-200">{userData.name || "No Name"}</h2>

                        <p className="text-purple-400 text-sm">@{userData.login || "N/A"}</p>

                        <p className="text-sm mt-2 text-purple-200/80">{userData.bio || "NO Bio.."}</p>

                        <div className="flex flex-wrap gap-4 mt-4 text-sm text-pink-200">

                            <div>
                                <span className="font-semibold text-pink-300">Public Repos : </span>
                                {userData.public_repos}
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">Followers : </span>
                                {userData.followers}
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">Following : </span>
                                {userData.following}
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">Joined : </span>
                                {new Date(userData.created_at).toLocaleDateString()}
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">Location: </span>
                                {userData.location || "N/A"}
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">Company: </span>
                                {userData.company || "N/A"}
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">Blog: </span>
                                <a
                                    href={userData.blog || "#"}
                                    className="text-pink-300 hover:underline"
                                    target="_blank"
                                >
                                    {userData.blog || "N/A"}
                                </a>
                            </div>

                           

                            <div>
                                <span className="font-semibold text-pink-300">Email: </span>
                                {userData.email || "Not Public"}
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">GitHub: </span>
                                <a
                                    href={userData.html_url}
                                    className="text-yellow-300 hover:underline"
                                    target="_blank"
                                >
                                    View Profile
                                </a>
                            </div>

                            <div>
                                <span className="font-semibold text-pink-300">Twitter: </span>
                                {userData.twitter_username ? (
                                    <a
                                        href={`https://twitter.com/${userData.twitter_username}`}
                                        className="text-ppink-300 hover:underline"
                                        target="_blank"
                                    >
                                        @{userData.twitter_username}
                                    </a>
                                ) : "N/A"}
                            </div>

                        </div>

                    </div>

                </div>
            )}

            <footer className="text-xs text-center text-purple-400/70 mt-10">
                Built with 💜 using Tailwind CSS
            </footer>



        </div>
        <footer className="text-xs text-center text-pink-200 fixed bottom-2 left-0 w-full">
  Designed & Developed by YS Bhadoriya • 2025
</footer>
    </>
}

export default GitFind;
