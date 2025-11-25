import React from "react";
import "./Page1.css";

function Page1() {
	return (
		<div className="page1-container">
			{/* Desktop: Stack with row, Tablet/Mobile: Column */}
			<div className="stack-container">
				{/* Desktop: Row with Box1 and Column */}
				<div className="main-row">
					<div className="box1"></div>

					<div className="column-group">
						<div className="boxA"></div>
						<div className="boxB"></div>
						<div className="boxC"></div>
						<div className="spacer"></div>
						<div className="boxS1"></div>
						<div className="boxS2"></div>
						<div className="boxS3"></div>
					</div>
				</div>
			</div>

			{/* Box2 - positioned at top center on desktop */}
			<div className="box2"></div>

			{/* Tablet/Mobile specific layout */}
			<div className="tablet-mobile-layout">
				<div className="box1-simple"></div>
				<div className="box2-simple"></div>

				<div className="row-group-1">
					<div className="boxA-simple"></div>
					<div className="boxB-simple"></div>
				</div>

				<div className="row-group-2">
					<div className="boxC-simple"></div>
					<div className="column-small">
						<div className="boxS1-small"></div>
						<div className="boxS2-small"></div>
						<div className="boxS3-small"></div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Page1;
