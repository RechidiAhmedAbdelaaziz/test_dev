import React from "react";
import "./NavBar.css";

function NavBar({ currentPage, setCurrentPage }) {
	return (
		<nav className="navbar">
			<button className={currentPage === 1 ? "active" : ""} onClick={() => setCurrentPage(1)}>
				Page 1
			</button>
			<button className={currentPage === 2 ? "active" : ""} onClick={() => setCurrentPage(2)}>
				Page 2
			</button>
			<button className={currentPage === 3 ? "active" : ""} onClick={() => setCurrentPage(3)}>
				Page 3
			</button>
			<button className={currentPage === 4 ? "active" : ""} onClick={() => setCurrentPage(4)}>
				Page 4
			</button>
		</nav>
	);
}

export default NavBar;
