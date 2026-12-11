"use strict";

class BoardImport {
	static #jobsUrl = "/api/v3/board-import/jobs";
	static #finalStatuses = ["finished", "failed"];
	static #gatewayErrorStatuses = [502, 503, 504];
	static #importBoardButtonInRoom = '[data-testid="import-board-button"]';
	static #importDialog = '[data-testid="board-import-dialog"]';
	static #linkInput = '[data-testid="board-import-link"] input';
	static #edumapsSource = '[data-testid="board-import-source-edumaps"] input';
	static #fileInput = '[data-testid="board-import-file"] input[type="file"]';
	static #importButton = '[data-testid="board-import-dialog-confirm"]';
	static #closeButton = '[data-testid="board-import-dialog-cancel"]';
	static #jobStatus = '[data-testid="board-import-job-status"]';
	static #importError = '[data-testid="board-import-error"]';
	static #jobTile = '[data-testid="board-import-job-tile"]';
	static #notificationText = '[data-testid="alert-text"]';
	static #importReportMenuAction = '[data-testid="kebab-menu-action-import-report"]';
	static #reportDialog = '[data-testid="board-import-report-dialog"]';
	static #reportRow = '[data-testid="board-import-report-row"]';
	static #reportOpenBoardButton = '[data-testid="board-import-report-open-board"]';

	waitForBoardImportApi() {
		this.#waitForJobsRoute(12);
		// The jobs route answers also when the import is off, so only the config shows the flag.
		cy.request("/api/v3/config/public").then(({ body }) => {
			expect(
				body.FEATURE_BOARD_IMPORT_ENABLED,
				"FEATURE_BOARD_IMPORT_ENABLED"
			).to.eq(true);
		});
	}

	// The board import API runs in its own pod, which can still start up on a new namespace.
	#waitForJobsRoute(triesLeft) {
		cy.request({
			url: `${BoardImport.#jobsUrl}/000000000000000000000000`,
			failOnStatusCode: false,
		}).then(({ status }) => {
			if (BoardImport.#gatewayErrorStatuses.includes(status) && triesLeft > 1) {
				cy.wait(10000).then(() => this.#waitForJobsRoute(triesLeft - 1));

				return;
			}

			expect(status, "status of the board import API").to.not.be.oneOf(
				BoardImport.#gatewayErrorStatuses
			);
		});
	}

	clickOnImportBoardButtonInRoom() {
		cy.get(BoardImport.#importBoardButtonInRoom).click();
	}

	seeBoardImportDialog() {
		cy.get(BoardImport.#importDialog).should("be.visible");
	}

	enterLinkInBoardImportDialog(link) {
		cy.get(BoardImport.#linkInput).clear().type(link);
	}

	clickOnImportButtonInBoardImportDialog() {
		cy.get(BoardImport.#importButton).click();
	}

	closeBoardImportDialog() {
		cy.get(BoardImport.#closeButton).click();
		cy.get(BoardImport.#importDialog).should("not.exist");
	}

	reloadPage() {
		cy.reload();
	}

	seeBoardImportJobHasStatus(expectedStatus, timeoutInSeconds) {
		// Polling sees a short-lived status only by chance, so only a final status is reliable.
		expect(BoardImport.#finalStatuses).to.include(expectedStatus);
		expect(timeoutInSeconds).to.be.a("number");
		this.#seeBoardImportStartedWithoutError(timeoutInSeconds);
		// A job with a final status never changes, so the test stops at once.
		cy.get(BoardImport.#jobStatus, { timeout: timeoutInSeconds * 1000 })
			.should(($status) => {
				expect($status.attr("data-status")).to.be.oneOf(
					BoardImport.#finalStatuses
				);
			})
			.then(($status) => {
				expect(
					$status.attr("data-status"),
					"status of the board import job"
				).to.eq(expectedStatus);
			});
	}

	seeBoardImportStarted() {
		// Before the start, the button Cancel of the form has the same test id as the button Close.
		this.#seeBoardImportStartedWithoutError(30);
	}

	// The dialog shows an error and no status when the start of the import fails.
	#seeBoardImportStartedWithoutError(timeoutInSeconds) {
		cy.get(`${BoardImport.#jobStatus}, ${BoardImport.#importError}`, {
			timeout: timeoutInSeconds * 1000,
		}).then(($elements) => {
			expect(
				$elements.filter(BoardImport.#importError).text().trim(),
				"error in the board import dialog"
			).to.be.empty;
		});
	}

	seeBoardImportEndedNotification(boardTitle, timeoutInSeconds) {
		// The notification shows for 10 seconds only, so the test waits for it before other checks.
		cy.contains(BoardImport.#notificationText, boardTitle, {
			timeout: timeoutInSeconds * 1000,
		}).should("be.visible");
	}

	doNotSeeBoardImportJobTile() {
		// A running import and a failed import both show as a tile.
		cy.get(BoardImport.#jobTile).should("not.exist");
	}

	openImportReportOfBoardInRoom(position) {
		cy.get(`[data-testid="board-dot-menu-${position}"]`).click();
		cy.get(BoardImport.#importReportMenuAction).click();
	}

	seeBoardImportReport() {
		cy.get(BoardImport.#reportDialog).should("be.visible");
	}

	seeCardWithResultInBoardImportReport(cardTitle, result) {
		cy.contains(BoardImport.#reportRow, cardTitle).should(
			"have.attr",
			"data-result",
			result
		);
	}

	clickOnOpenBoardInBoardImportReport() {
		cy.get(BoardImport.#reportOpenBoardButton).click();
		cy.get(BoardImport.#reportDialog).should("not.exist");
	}

	selectFileInBoardImportDialog(fileName) {
		// The dialog shows the file input only for a source that is imported from a file.
		cy.get(BoardImport.#edumapsSource).check();
		// The native file input is hidden. `force` also skips the disabled check.
		cy.get(BoardImport.#fileInput)
			.should("not.be.disabled")
			.selectFile(`cypress/fixtures/${fileName}`, { force: true });
	}
}
export default BoardImport;
