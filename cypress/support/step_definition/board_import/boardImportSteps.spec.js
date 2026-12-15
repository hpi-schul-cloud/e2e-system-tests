const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
import BoardImport from "../../pages/board_import/pageBoardImport";
import Rooms from "../../pages/rooms/pageRooms";

const boardImport = new BoardImport();
const rooms = new Rooms();

Given("the board import API is available", () => {
	boardImport.waitForBoardImportApi();
});

When("I click on the button to import a board in the room", () => {
	rooms.openAddContentMenu();
	boardImport.clickOnImportBoardButtonInRoom();
});

Then("I see the dialog to import a board", () => {
	boardImport.seeBoardImportDialog();
});

When("I enter the link {string} in the board import dialog", (link) => {
	boardImport.enterLinkInBoardImportDialog(link);
});

When("I click on the button Import in the board import dialog", () => {
	boardImport.clickOnImportButtonInBoardImportDialog();
});

Then(
	"I see the report of the finished board import within {int} seconds",
	(timeoutInSeconds) => {
		boardImport.seeReportOfFinishedBoardImport(timeoutInSeconds);
	}
);

When("I click on the button Close in the board import dialog", () => {
	boardImport.closeBoardImportDialog();
});

When("I reload the page", () => {
	boardImport.reloadPage();
});

Then("I see that the board import has started", () => {
	boardImport.seeBoardImportStarted();
});

Then(
	"I see the notification that the import of the board {string} ended within {int} seconds",
	(boardTitle, timeoutInSeconds) => {
		boardImport.seeBoardImportEndedNotification(boardTitle, timeoutInSeconds);
	}
);

When(
	"I close the notification that the import of the board {string} ended",
	(boardTitle) => {
		boardImport.closeBoardImportEndedNotification(boardTitle);
	}
);

Then("I do not see a board import tile in the room", () => {
	boardImport.doNotSeeBoardImportJobTile();
});

When("I select the file {string} in the board import dialog", (fileName) => {
	boardImport.selectFileInBoardImportDialog(fileName);
});

When(
	"I open the import report of the board at position {string} in the room",
	(position) => {
		boardImport.openImportReportOfBoardInRoom(position);
	}
);

Then("I see the board import report", () => {
	boardImport.seeBoardImportReport();
});

Then(
	"I see the card {string} with the result {string} in the board import report",
	(cardTitle, result) => {
		boardImport.seeCardWithResultInBoardImportReport(cardTitle, result);
	}
);

Then("I see the board import report on the full screen", () => {
	boardImport.seeBoardImportReportOnFullScreen();
});

Then("I see the counts of the board import report one below the other", () => {
	boardImport.seeCountsOfBoardImportReportOneBelowTheOther();
});

Then("I see the cards of the board import report as a list that fits the screen", () => {
	boardImport.seeCardsOfBoardImportReportAsListThatFitsTheScreen();
});

Then("I see the cards of the board import report as a table", () => {
	boardImport.seeCardsOfBoardImportReportAsTable();
});

Then("I see the buttons of the board import report on the screen", () => {
	boardImport.seeButtonsOfBoardImportReportOnScreen();
});

When("I click on the button Close in the board import report", () => {
	boardImport.closeBoardImportReport();
});

When("I click on the button Open board in the board import report", () => {
	boardImport.clickOnOpenBoardInBoardImportReport();
});
