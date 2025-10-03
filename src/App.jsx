import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from "react";
import Intro from './components/Intro';
import Career from './components/Career';
import WritingSection from './components/WritingSection';
import ProjectsSection from './components/ProjectsSection';

function App() {
  

  return (
    <>
      <Intro/>
      <Career/>
      <WritingSection/>
      <ProjectsSection/>
    </>
  )
}

export default App
