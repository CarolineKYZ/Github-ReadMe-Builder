import './App.css'
import { useState } from 'react';
import Header from './components/Header.jsx'
import IntroductionEditor from './components/IntroductionEditor.jsx'
import PreviewPanel from './components/PreviewPanel.jsx'
import MarkdownOutput from './components/MarkdownOutput.jsx'

function App() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");

  return (
    <div>

    <Header 
      title="README Studio"
      subtext="Create your perfect GitHub profile." 
    />

    <IntroductionEditor 
        name={name}
        setName={setName}
        title={title}
        setTitle={setTitle}
    />

    <PreviewPanel 
      name={name} 
      title={title} 
    />

    <MarkdownOutput
      name={name}
      title={title}
    />
       
    </div>
  );
}

export default App