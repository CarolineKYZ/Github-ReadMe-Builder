import './App.css'
import { useState } from 'react';
import Header from './components/Header.jsx'
import IntroductionEditor from './components/IntroductionEditor.jsx'
import PreviewPanel from './components/PreviewPanel.jsx'
import MarkdownOutput from './components/MarkdownOutput.jsx'

function App() {
  const [name, setName] = useState("Name");
  const [title, setTitle] = useState("Work Title");
  const [description, setDescription] = useState("Personal Description");
  const [bannerChoice, setBannerChoice] = useState("forrest");
  const [customBannerURL, setCustomBannerURL] = useState("");

  /// TODO: reliable banner host for images
  const banners = [
    {
        id: "ocean",
        label: "ocean",
        url: "https://i.pinimg.com/1200x/2d/c8/ad/2dc8ad070d1df2e20237252fbf307c14.jpg"

    },
    {
        id: "mountains",
        label: "mountains",
        url: "https://i.pinimg.com/1200x/de/8f/c5/de8fc5642a04ba99df119f62d58792b4.jpg"
    },
    {
        id: "forrest",
        label: "forrest",
        url: "https://i.pinimg.com/1200x/8d/3c/33/8d3c331b964a413ebd4945acee957cfa.jpg"
    },
    {
        id: "custom",
        label: "customURL"
    }
  ]

  return (
    <div className="app-layout">

      <nav className="sidebar">
        {
          /* navigation buttons will go here! */
        }
      </nav>

      <main className="editor-workspace">

        <section className="customization-panel">
          <header className="header-tag">
            <Header 
              title="README Studio"
              subtext="Create your perfect GitHub profile." 
            />
          </header>

          <IntroductionEditor 
            name={name}
            setName={setName}
            title={title}
            setTitle={setTitle}
            description={description}
            setDescription={setDescription}
            bannerChoice={bannerChoice}
            setBannerChoice={setBannerChoice}
            customBannerURL={customBannerURL}
            setCustomBannerURL={setCustomBannerURL}
          />
        </section>

       
        <section className="preview-panel">
           <h2>Live Preview</h2>
          <PreviewPanel 
            name={name} 
            title={title} 
            description={description}
            bannerChoice={bannerChoice}
            customBannerURL={customBannerURL}
            banners={banners}
          />
        </section>

        <section className="output-panel">
          <MarkdownOutput
            name={name}
            title={title}
            description={description}
            bannerChoice={bannerChoice}
            customBannerURL={customBannerURL}
            banners={banners}
          />
        </section>
       
      </main>
    </div>
  );
}

export default App