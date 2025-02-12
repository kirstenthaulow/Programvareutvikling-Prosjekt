const Subject =
	() => {
		const courses =
			[
				"TMA4100",
				"TMA4110",
				"TMA4120",
				"TMA4125",
				"TMA4140",
				"TDT4100",
				"TDT4110",
				"TDT4120",
			];

		return (
			<div>
				<div>
					<div className="notesList">
						{courses.map(
							(
								course,
								index
							) => (
								<div
									key={
										index
									}
									className="subject"
								>
									{
										course
									}
								</div>
							)
						)}
					</div>
				</div>
			</div>
		);
	};

export default Subject;
