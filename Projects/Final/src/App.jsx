import { useState } from "react";

const tabs = [
  { id: "about", label: "About", content: "I am a web development student." },
  { id: "skills", label: "Skills", content: "HTML, CSS, JavaScript and React." },
  { id: "contact", label: "Contact", content: "hello@example.com" },
];
function App() {
  const [counter,setCounter] = useState(tabs.id);
  return (
    <>
      <div>
       {tabs.map(tab => (
          <button key={tab.id}
          
          > 
          {tabs.label} </button>
       ))}
       {/* <br /> */}
       <p>{tabs.content}</p> 
     </div>
    </>
  )
}

export default App


// I have three tabs: About, Skills and Contact. When I click a tab I want to see only its content below the tabs, and the active tab should look different from the others (bold). When the page first loads, the About tab should already be open.

// Starter code (component Tabs, render it in App.jsx):

// --------------------------------------------------------

// import { useState } from "react";

// const tabs = [
//   { id: "about", label: "About", content: "I am a web development student." },
//   { id: "skills", label: "Skills", content: "HTML, CSS, JavaScript and React." },
//   { id: "contact", label: "Contact", content: "hello@example.com" },
// ];

// export default function Tabs() {
//   // TODO: keep track of the active tab

//   return (
//     <div>
//       {tabs.map(tab => (
//         <button key={tab.id}>{tab.label}</button>
//       ))}
//       <p>{/* TODO: show the active tab's content */}</p>
//     </div>
//   );
// }
// --------------------------------------