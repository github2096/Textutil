import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  // 🔤 BASIC FUNCTIONS
  const handleUpClick = () => setText(text.toUpperCase());
  const handleLoClick = () => setText(text.toLowerCase());
  const handleClearClick = () => setText("");

  // 🧹 CLEANING
  const handleExtraSpaces = () => setText(text.split(/\s+/).join(" "));
  const handleRemoveSpaces = () => setText(text.replace(/\s/g, ""));
  const handleTrim = () => setText(text.trim());
  const handleRemoveNumbers = () => setText(text.replace(/[0-9]/g, ""));
  const handleRemoveSpecial = () =>
    setText(text.replace(/[^a-zA-Z0-9 ]/g, ""));

  // 🔄 TRANSFORM
  const handleCapitalize = () => {
    const newText = text
      .toLowerCase()
      .split(" ")
      .map((word) =>
        word ? word.charAt(0).toUpperCase() + word.slice(1) : ""
      )
      .join(" ");
    setText(newText);
  };

  const handleSentenceCase = () => {
    let newText = text.toLowerCase();
    setText(newText.charAt(0).toUpperCase() + newText.slice(1));
  };

  const handleReverse = () =>
    setText(text.split("").reverse().join(""));

  const handleToggleCase = () => {
    let newText = "";
    for (let char of text) {
      newText += char === char.toUpperCase()
        ? char.toLowerCase()
        : char.toUpperCase();
    }
    setText(newText);
  };

  // 📋 UTILITIES
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert("Text copied!");
  };

  const handleReplace = () => {
    let find = prompt("Enter word to replace:");
    let replace = prompt("Enter new word:");
    if (find && replace) {
      setText(text.replaceAll(find, replace));
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "text.txt";
    document.body.appendChild(element);
    element.click();
  };

  // 🔊 ADVANCED
  const handleSpeak = () => {
    let msg = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(msg);
  };

  const handleVoice = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.onresult = (event) => {
      setText(event.results[0][0].transcript);
    };
    recognition.start();
  };

  // 📊 ANALYSIS
  const wordCount = text
    .split(/\s+/)
    .filter((e) => e.length !== 0).length;

  const handleVowelCount = () => {
    let count = (text.match(/[aeiouAEIOU]/g) || []).length;
    alert("Vowels: " + count);
  };

  const handleConsonantCount = () => {
    let count = (text.match(/[bcdfghjklmnpqrstvwxyz]/gi) || []).length;
    alert("Consonants: " + count);
  };

  // INPUT
  const handleOnChange = (e) => setText(e.target.value);

  return (
    <>
      <div className="container">
        <h1>{props.heading || "Enter text to analyze below"}</h1>

        <textarea
          className="form-control mb-3"
          value={text}
          onChange={handleOnChange}
          rows="6"
          placeholder="Enter your text here..."
        />

        {/* 🔥 BUTTONS */}
        <div className="d-flex flex-wrap gap-2">

          <button disabled={!text} className="btn btn-primary" onClick={handleUpClick}>Uppercase</button>
          <button disabled={!text} className="btn btn-primary" onClick={handleLoClick}>Lowercase</button>
          <button disabled={!text} className="btn btn-secondary" onClick={handleToggleCase}>Toggle Case</button>
          <button disabled={!text} className="btn btn-warning" onClick={handleCapitalize}>Capitalize</button>
          <button disabled={!text} className="btn btn-warning" onClick={handleSentenceCase}>Sentence Case</button>
          <button disabled={!text} className="btn btn-info" onClick={handleReverse}>Reverse</button>

          <button disabled={!text} className="btn btn-danger" onClick={handleClearClick}>Clear</button>
          <button disabled={!text} className="btn btn-dark" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
          <button disabled={!text} className="btn btn-dark" onClick={handleRemoveSpaces}>Remove All Spaces</button>
          <button disabled={!text} className="btn btn-dark" onClick={handleTrim}>Trim</button>
          <button disabled={!text} className="btn btn-dark" onClick={handleRemoveNumbers}>Remove Numbers</button>
          <button disabled={!text} className="btn btn-dark" onClick={handleRemoveSpecial}>Remove Special</button>

          <button disabled={!text} className="btn btn-success" onClick={handleCopy}>Copy</button>
          <button disabled={!text} className="btn btn-success" onClick={handleReplace}>Find & Replace</button>
          <button disabled={!text} className="btn btn-success" onClick={handleDownload}>Download</button>

          <button disabled={!text} className="btn btn-outline-primary" onClick={handleVowelCount}>Vowels</button>
          <button disabled={!text} className="btn btn-outline-primary" onClick={handleConsonantCount}>Consonants</button>

          <button disabled={!text} className="btn btn-outline-success" onClick={handleSpeak}>Speak</button>
          <button className="btn btn-outline-success" onClick={handleVoice}>Voice Input</button>

        </div>
      </div>

      {/* 📊 SUMMARY */}
      <div className="container mt-4">
        <h2>Your Text Summary</h2>
        <p>{wordCount} words and {text.length} characters</p>
        <p>{(0.008 * wordCount).toFixed(2)} minutes read</p>

        <h2>Preview</h2>
        <p>{text || "Nothing to preview..."}</p>
      </div>
    </>
  );
}