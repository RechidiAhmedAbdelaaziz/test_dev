import React, { useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import Page1 from "./components/Page1";
import Page2 from "./components/Page2";
import Page3 from "./components/Page3";
import Page4 from "./components/Page4";

function App() {
	const [currentPage, setCurrentPage] = useState(1);

	const renderPage = () => {
		switch (currentPage) {
			case 1:
				return <Page1 />;
			case 2:
				return <Page2 />;
			case 3:
				return <Page3 />;
			case 4:
				return <Page4 />;
			default:
				return <Page1 />;
		}
	};

	return (
		<div className="App">
			<NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} />
			<main className="main-content">{renderPage()}</main>
		</div>
	);
}

export default App;
