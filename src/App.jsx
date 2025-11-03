import React, { useEffect, useState } from 'react'

const App = () => {
  const [data, setData] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)

  const fetchImages = async() => {
    setLoading(true)
    const res = await fetch(`https://picsum.photos/v2/list?page=${currentPage}&limit=10`)
    if(!res.ok) throw new Error("There is a problem while fetching data");
    const result = await res.json()
    setData((prev) => [...prev, ...result])
    setLoading(false)
  }

  useEffect(() => {
    fetchImages()
  }, [currentPage])

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 && !loading) {
        setCurrentPage((prev) => prev + 1)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [loading])
  
  return (
    <div className='App'>
      <h1>Infinite Scrolling Practice</h1>
      <div className='grid'>
        {data.map((img, index) => (
          <img key={`${img.id}-${index}`} src={img.download_url} alt="random" />
        ))}
      </div>
      {loading && <p>Loading more images</p>}
    </div>
  )
}

export default App