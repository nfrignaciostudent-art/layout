import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <div class="container">
      <div class="header">Ignacio, Nhico Francis R.</div>
      <div class="content">
        <div class="content1">
          <div class="leftt">
            <div class="hero">Hero</div>
            <div class="sidebar">Sidebar</div>
          </div>
          <div class="rightt">
            <div class="maincontent">Main Content</div>
            <div class="extracontent">Extra Content</div>
          </div>
        </div>
        <div class="content2">
          <div class="relatedimages">Related Images</div>
          <div class="relatedposts">Related Posts</div>
        </div>
      </div>
      <div class="footer">C-PCIT9LAB</div>
    </div>
  )
}

export default App