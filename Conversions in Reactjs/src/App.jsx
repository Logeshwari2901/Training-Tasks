import { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [wordOutput, setWordOutput] = useState("");

  const [word, setWord] = useState("");
  const [numberOutput, setNumberOutput] = useState("");

  const [char, setChar] = useState("");
  const [asciiOutput, setAsciiOutput] = useState("");

  const [mixInput, setMixInput] = useState("");
  const [mixOutput, setMixOutput] = useState("");

  const [text, setText] = useState("");
  const [lowerOutput, setLowerOutput] = useState("");

  const [text1, setText1] = useState("");
  const [upperOutput, setUpperOutput] = useState("");

  const [text2, setText2] = useState("");
  const [reverseOutput, setReverseOutput] = useState("");

  const [text3, setText3] = useState("");
  const [replaceChar, setReplaceChar] = useState("");
  const [replacementChar, setReplacementChar] = useState("");
  const [output, setOutput] = useState("");

  const [mainWord, setMainWord] = useState("");
  const [indexValue, setIndexValue] = useState("");
  const [splitResult, setSplitResult] = useState("");

  const ones = [
    "Zero",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
    "Thirteen",
    "Fourteen",
    "Fifteen",
    "Sixteen",
    "Seventeen",
    "Eighteen",
    "Nineteen",
  ];

  const tens = [
    "",
    "",
    "Twenty",
    "Thirty",
    "Forty",
    "Fifty",
    "Sixty",
    "Seventy",
    "Eighty",
    "Ninety",
  ];

  const numberToWords = (num) => {
    if (num < 20) return ones[num];
    if (num < 100)
      return (
        tens[Math.floor(num / 10)] +
        (num % 10 !== 0 ? " " + ones[num % 10] : "")
      );
    if (num < 1000)
      return (
        ones[Math.floor(num / 100)] +
        " Hundred" +
        (num % 100 !== 0 ? " " + numberToWords(num % 100) : "")
      );
    if (num < 100000)
      return (
        numberToWords(Math.floor(num / 1000)) +
        " Thousand" +
        (num % 1000 !== 0 ? " " + numberToWords(num % 1000) : "")
      );
    if (num < 10000000)
      return (
        numberToWords(Math.floor(num / 100000)) +
        " Lakh" +
        (num % 100000 !== 0 ? " " + numberToWords(num % 100000) : "")
      );
    if (num < 1000000000)
      return (
        numberToWords(Math.floor(num / 10000000)) +
        " Crore" +
        (num % 10000000 !== 0 ? " " + numberToWords(num % 10000000) : "")
      );
    if (num < 10000000000)
      return (
        numberToWords(Math.floor(num / 100000000)) +
        " Arab" +
        (num % 100000000 !== 0 ? " " + numberToWords(num % 100000000) : "")
      );

    return "Number too large";
  };

  const handleNumberChange = (e) => {
    const value = e.target.value;
    setNumber(value);

    if (value !== "" && !isNaN(value)) {
      const num = Number(value);
      setWordOutput(numberToWords(num));
    } else {
      setWordOutput("");
    }
  };
  const wordsToNumber = (str) => {
    const ones = {
      zero: 0,
      one: 1,
      two: 2,
      three: 3,
      four: 4,
      five: 5,
      six: 6,
      seven: 7,
      eight: 8,
      nine: 9,
      ten: 10,
      eleven: 11,
      twelve: 12,
      thirteen: 13,
      fourteen: 14,
      fifteen: 15,
      sixteen: 16,
      seventeen: 17,
      eighteen: 18,
      nineteen: 19,
    };

    const tens = {
      twenty: 20,
      thirty: 30,
      forty: 40,
      fifty: 50,
      sixty: 60,
      seventy: 70,
      eighty: 80,
      ninety: 90,
    };

    const words = str.toLowerCase().trim().split(/\s+/);
    let total = 0;
    let current = 0;

    for (let word of words) {
      if (ones[word] !== undefined) {
        current += ones[word];
      } else if (tens[word] !== undefined) {
        current += tens[word];
      } else if (word === "hundred") {
        current *= 100;
      } else if (word === "thousand") {
        current *= 1000;
        total += current;
        current = 0;
      } else if (word === "lakh") {
        current *= 100000;
        total += current;
        current = 0;
      } else if (word === "crore") {
        current *= 10000000;
        total += current;
        current = 0;
      }
    }
    total += current;
    return total;
  };
  const handleWordChange = (e) => {
    const value = e.target.value;
    setWord(value);

    if (value !== "") {
      setNumberOutput(wordsToNumber(value));
    } else {
      setNumberOutput("");
    }
  };
  const handleCharChange = (e) => {
    const value = e.target.value;
    setChar(value);
    if (value.length === 1) {
      setAsciiOutput(value.charCodeAt(0));
    } else {
      setAsciiOutput("");
    }
  };
  const handleMixChange = (e) => {
    const value = e.target.value.replace(/\s/g, "");
    setMixInput(value);
    const total = value.length;

    if (value !== "") {
      let alphabets = [];
      let numbers = [];
      let specials = [];

      for (let ch of value) {
        if (/[a-zA-Z]/.test(ch)) alphabets.push(ch);
        else if (/[0-9]/.test(ch)) numbers.push(ch);
        else specials.push(ch);
      }
      setMixOutput(
        `Alphabets :(${alphabets.length}) - ${alphabets.join(", ")}\n` +
          `Numbers :(${numbers.length})- ${numbers.join(", ")}\n` +
          `Specials :(${specials.length})-${specials.join(", ")}\n` +
          `Total Characters: ${total}`
      );
    } else {
      setMixOutput("");
    }
  };
  const handleCaseChange = (e) => {
    const value = e.target.value;
    if (/^[A-Z]*$/.test(value)) {
      setText(value);
      setLowerOutput(value.toLowerCase());
    }
  };

  const handleUpperChange = (e) => {
    const value = e.target.value;
    if (/^[a-z]*$/.test(value)) {
      setText1(value);
      setUpperOutput(value.toUpperCase());
    }
  };
  const handleStringChange = (e) => {
    const value = e.target.value;
    setText2(value);
    setReverseOutput(value.split("").reverse().join(""));
  };
  const handleLetterChange = (text, oldChar, newChar) => {
    if (text && oldChar && newChar) {
      const result = text.split(oldChar).join(newChar);
      setOutput(result);
    } else {
      setOutput("");
    }
  };

  const handleSplitByIndex = (word, index) => {
    if (word && index !== "") {
      const idx = parseInt(index);
      if (!isNaN(idx) && idx >= 0 && idx < word.length) {
        setSplitResult(word.substring(idx));
      } else {
        setSplitResult("");
      }
    } else {
      setSplitResult("");
    }
  };

  return (
    <main style={{ padding: "20px" }}>
      <div className="empty-container">
        <center>
          <h4>Number And Word Converter</h4>
        </center>
        <div className="app-row">
          <label>Enter Number</label>
          <input
            type="number"
            value={number}
            onChange={handleNumberChange}
          ></input>
        </div>

        <div className="span-box">{wordOutput}</div>

        <div className="app-row">
          <label>Enter Number Names</label>
          <input type="text" value={word} onChange={handleWordChange}></input>
        </div>
        <div className="span-box">{numberOutput}</div>

        <center>
          <h3> Ascii Values</h3>
        </center>
        <div className="app-row">
          <label>Enter Char</label>
          <input
            type="text"
            value={char}
            onChange={handleCharChange}
            maxLength={1}
          ></input>
        </div>
        <div className="span-box">{asciiOutput}</div>

        <center>
          <h3>Count of Characters</h3>
        </center>
        <div className="app-row">
          <label>Enter the value</label>
          <input
            type="text"
            value={mixInput}
            onChange={handleMixChange}
          ></input>
          <br></br>
        </div>
        <pre style={{ marginTop: "10px", fontWeight: "bold" }}>{mixOutput}</pre>

        <center>
          <h3>Case Conversion</h3>
        </center>
        <div className="app-row">
          <label>Enter Upper Case</label>
          <input type="text" value={text} onChange={handleCaseChange}></input>
        </div>
        <div className="span-box">{lowerOutput}</div>
        <br></br>
        <div className="app-row">
          <label>Enter Lower Case</label>
          <input type="text" value={text1} onChange={handleUpperChange}></input>
        </div>
        <div className="span-box">{upperOutput}</div>
        <center>
          <h3>Reverse the String</h3>
        </center>
        <div className="app-row">
          <label>Enter Word </label>
          <input
            type="text"
            value={text2}
            onChange={handleStringChange}
          ></input>
        </div>
        <div className="span-box">{reverseOutput}</div>
        <center>
          <h3>Replacing of Character</h3>
        </center>
        <div className="app-row">
          <label>Enter Word:</label>
          <input
            type="text"
            value={text3}
            onChange={(e) => {
              const value = e.target.value;
              setText3(value);
              handleLetterChange(value, replaceChar, replacementChar);
            }}
          />
        </div>
        <div className="app-row">
          <label>Replace Character</label>
          <input
            type="text"
            maxLength={1}
            value={replaceChar}
            onChange={(e) => {
              const value = e.target.value;
              setReplaceChar(value);
              handleLetterChange(text3, value, replacementChar);
            }}
          />
        </div>
        <div className="app-row">
          <label>Replacement Character</label>
          <input
            type="text"
            maxLength={1}
            value={replacementChar}
            onChange={(e) => {
              const value = e.target.value;
              setReplacementChar(value);
              handleLetterChange(text3, replaceChar, value);
            }}
          />
        </div>

        <div className="span-box">Output: {output}</div>
        <center>
          <h3>Split the Words</h3>
        </center>
        <div className="app-row">
          <label>Enter Word</label>
          <input
            type="text"
            value={mainWord}
            onChange={(e) => {
              const val = e.target.value;
              setMainWord(val);
              handleSplitByIndex(val, indexValue);
            }}
          ></input>
        </div>
        <div className="app-row">
          <label>Enter Index</label>
          <input
            type="text"
            value={indexValue}
            onChange={(e) => {
              const val = e.target.value;
              setIndexValue(val);
              handleSplitByIndex(mainWord, val);
            }}
          ></input>
        </div>
        <div className="app-row">
          <label>Output: </label>
          <input type="text" value={splitResult} readOnly />
        </div>
      </div>
    </main>
  );
}
export default App;
