const { When, Then } = require("@badeball/cypress-cucumber-preprocessor");
import GlobalActions from "../../pages/common_helper/globalActions";
import GlobalAssertions from "../../pages/common_helper/globalAssertions";
import Rooms from "../../pages/rooms/pageRooms";
import Collabora from "../../pages/rooms_board/pageCollabora";
import RoomBoards from "../../pages/rooms_board/pageRoomsBoard";

const collabora = new Collabora();
const roomBoards = new RoomBoards();
const rooms = new Rooms();
const globalActions = new GlobalActions();
const globalAssertions = new GlobalAssertions();

When("I enter card title {string} in the card title field", (cardTitle) => {
	roomBoards.enterCardTitleInBoard(cardTitle);
});

Then("I see a card titled {string}", (cardTitle) => {
	roomBoards.verifyCardTitleInBoard(cardTitle);
});

Then("I do not see a card titled {string}", (cardTitle) => {
	roomBoards.verifyCardTitleNotInBoard(cardTitle);
});

Then(
	"I see card {string} is inserted above card {string}",
	(newCardTitle, existingCardTitle) => {
		roomBoards.verifyCardInsertedAboveCard(newCardTitle, existingCardTitle);
	}
);

When(
	"I select two rooms {string} and {string} in the board import drop-down list",
	(roomName1, roomName2) => {
		roomBoards.selectTwoRoomsForBoardImport(roomName1, roomName2);
	}
);

When("I click on the button Link in the success alert message", () => {
	roomBoards.clickAlertMessageLinkButton();
});

Then("I see the target board details page {string}", (boardNameTarget) => {
	roomBoards.verifyTargetBoardDetailsPage(boardNameTarget);
});

When("I click on the detailed view icon in the Link element", () => {
	roomBoards.clickDetailedViewIconInLinkElement();
});

Then("I see the detailed view of the Link element", () => {
	roomBoards.verifyDetailedViewOfLinkElementIsVisible();
});

Then("I see the URL {string} in the detailed view of the Link element", (linkName) => {
	roomBoards.verifyLinkURLInDetailedView(linkName);
});

Then("I see the URL {string} in the edit view of the Link element", (linkName) => {
	roomBoards.verifyLinkURLInEditDetailedView(linkName);
});

When("I click on the button Edit in the detailed view of the Link element", () => {
	roomBoards.clickEditButtonInLinkDetailedView();
});

When("I click on the button Show in the detailed view of the Link element", () => {
	roomBoards.clickShowButtonInLinkDetailedView();
});

When("I click on the button Close in the detailed view of the Link element", () => {
	roomBoards.clickCloseButtonInLinkDetailedView();
});

When("I click on the detailed view icon in the video conference element", () => {
	roomBoards.clickDetailedViewIconInVideoConferenceElement();
});

Then("I see the detailed view of the video conference element", () => {
	roomBoards.verifyDetailedViewOfVideoConferenceElementIsVisible();
});

Then(
	"I see the title {string} in the detailed view of the video conference element",
	(title) => {
		roomBoards.verifyVideoConferenceTitleInDetailedView(title);
	}
);

Then(
	"I see the title {string} in the edit view of the video conference element",
	(title) => {
		roomBoards.verifyVideoConferenceTitleInEditDetailedView(title);
	}
);

When(
	"I click on the button Edit in the detailed view of the video conference element",
	() => {
		roomBoards.clickEditButtonInVideoConferenceDetailedView();
	}
);

When(
	"I click on the button Show in the detailed view of the video conference element",
	() => {
		roomBoards.clickShowButtonInVideoConferenceDetailedView();
	}
);

When(
	"I click on the button Close in the detailed view of the video conference element",
	() => {
		roomBoards.clickCloseButtonInVideoConferenceDetailedView();
	}
);

When(
	"I drag and drop the board one {string} from position {string} to position {string}",
	(boardTitle, fromPosition, toPosition) => {
		roomBoards.dragBoardFromPositionToPosition(boardTitle, fromPosition, toPosition);
	}
);

Then("I see the board {string} at position {string}", (boardTitle, position) => {
	roomBoards.verifyBoardAtPosition(boardTitle, position);
});

When("I click on the board {string} in the room", (boardTitle) => {
	roomBoards.clickOnBoardInRoom(boardTitle);
});

Then("I see the card titled {string} on the target board", (cardTitle) => {
	roomBoards.verifyCardPresentOnTargetBoard(cardTitle);
});

Then(
	"I do not see the source card in the source board after moving to the target board",
	() => {
		roomBoards.verifyCardNotPresentOnSourceBoard();
	}
);

When(
	"I select the column {string} from the column list in the move modal",
	(columnName) => {
		roomBoards.selectColumnInMoveCardModal(columnName);
	}
);

When("I select the room {string} from the room list in the move modal", (roomName) => {
	roomBoards.selectRoomInMoveCardModal(roomName);
});

When(
	"I select the board {string} from the board list in the move modal",
	(boardTitle) => {
		roomBoards.selectBoardInMoveCardModal(boardTitle);
	}
);

When("I select the room {string} from the room list in the modal", (roomName) => {
	roomBoards.selectRoomInImportModal(roomName);
});

When("I select the board {string} from the board list in the modal", (boardTitle) => {
	roomBoards.selectBoardInImportModal(boardTitle);
});

When("I select the column {string} from the column list in the modal", (columnName) => {
	roomBoards.selectColumnInImportModal(columnName);
});

Then("I copy the card URL", () => {
	roomBoards.copyCardURLInModal();
});

When("I open the shared URL for card", () => {
	roomBoards.openSharedCardURL();
});

Then("I see the element Link in the target card", () => {
	roomBoards.verifyLinkElementInDuplicatedCard();
});

Then("I see element Etherpad in the target card", () => {
	roomBoards.verifyEtherpadElementInDuplicatedCard();
});

Then("I see element Folder in the target card", () => {
	roomBoards.verifyFolderElementInDuplicatedCard();
});

Then("I see element Image in the target card", () => {
	roomBoards.verifyImageElementInDuplicatedCard();
});

Then(
	"I see that after duplicating the first card, the previously added second card has moved to the third position in the column",
	() => {
		roomBoards.verifySecondCardMovedToThirdPosition();
	}
);

When("I click on the option {string} on the card", (actionName) => {
	roomBoards.clickOnCardThreeDotAction(actionName);
});

Then("I see a duplicated card below the original first card", () => {
	roomBoards.seeDuplicatedCardBelowOriginal();
});

Then("I see collabora text editor", () => {
	collabora.seeCollaboraTextEditor();
});

When(
	"I type text {string} in collabora editor on position {string}, {string}",
	(text, posX, posY) => {
		collabora.typeCollaboraText(text, posX, posY);
	}
);

When("I click on the button Save in Collabora editor", () => {
	collabora.clickCollaboraSaveButton();
});

Then(
	"I cannot type text {string} in collabora editor on position {string}, {string}",
	(text, posX, posY) => {
		collabora.cannotTypeCollaboraText(text, posX, posY);
	}
);

When("I click on the icon File in collabora editor top toolbar", () => {
	collabora.clickCollaboraFileIcon();
});

When("I click on the button Download in collabora editor", () => {
	collabora.clickCollaboraDownloadButton();
});

When("I download by clicking on the option PDF download in collabora editor", () => {
	collabora.clickCollaboraPDFDownloadOption();
});

Then("I see an empty external tool element in the card", () => {
	roomBoards.verifyEmptyExternalToolElement();
});

Then("I do not see an empty external tool element in the card", () => {
	roomBoards.verifyEmptyExternalToolElementIsNotVisible();
});

When("I click on the button Cancel in external tool dialog", () => {
	roomBoards.clickCancelButton();
});

When("I click on the three dot menu in the external tool element", () => {
	roomBoards.openThreeDotMenuForExternalTool();
});

When("I click on the three dot in the element external tool bettermarks", () => {
	roomBoards.openThreeDotMenuForExternalTool();
});

When(
	"I click on the option Settings in the three dot menu of the external tool bettermarks",
	() => {
		roomBoards.selectBettermarksSettingOption();
	}
);

Then("I do not see the tool bettermarks in the card", () => {
	roomBoards.verifyBettermarksToolNotInCards();
});

When("I enter the tool display name {string}", (bettermarksTitle) => {
	roomBoards.enterToolDisplayName(bettermarksTitle);
});

Then(
	"I see the Title {string} and the Domain URL {string} of bettermarks in the card",
	(bettermarksTitle, bettermarksDomainUrl) => {
		roomBoards.verifyBettermarksToolAddedInCard(
			bettermarksTitle,
			bettermarksDomainUrl
		);
	}
);

Then("I see the chip Editable for all", () => {
	roomBoards.seeChipEditableForAll();
});

Then("I do not see the chip Editable for all", () => {
	roomBoards.seeNoChipEditableForAll();
});

Then("I enter link URL {string}", (linkName) => {
	roomBoards.enterLinkInLinkElement(linkName);
});

Then("I edit link URL to {string}", (newLinkName) => {
	roomBoards.editLinkInLinkElement(newLinkName);
});

When("I click on the three dot in the element Link", () => {
	roomBoards.clickOnThreeDotOnLinkElement();
});

Then("I do not see the element Link", () => {
	roomBoards.verifyLinkElementIsNotVisible();
});

Then("I see the element Link on the card", () => {
	roomBoards.seeLinkElementInRoomBoard();
});

Then("I see the URL {string} in the element Link", (linkName) => {
	roomBoards.verifyLinkURLInLinkElement(linkName);
});

Then("I see the empty link element", () => {
	roomBoards.verifyEmptyLinkElement();
});

Then("I do not see the empty link element", () => {
	roomBoards.verifyEmptyLinkElementIsNotVisible();
});

Then("I verify the element Link is clickable", () => {
	roomBoards.verifyLinkElementClickableInRoomBoard();
});

Then("I see the element Etherpad in the card", () => {
	roomBoards.verifyEtherpadIsVisibleOnCard();
});

Then("I verify the element Etherpad is clickable", () => {
	roomBoards.verifyEtherpadIsClickableInBoard();
});

Then("I see the element H5P {string} in the card", (title) => {
	roomBoards.seeH5PElementInRoomBoard(title);
});

Then("I see the empty H5P element", () => {
	roomBoards.verifyEmptyH5PElement();
});

Then("I do not see the empty H5P element", () => {
	roomBoards.verifyEmptyH5PElementIsNotVisible();
});

When("I click on the three dot in the element Etherpad", () => {
	roomBoards.clickOnThreeDotOnEtherpad();
});

When("I click on the three dot in the first element in lightbox", () => {
	roomBoards.clickOnFirstThreeDotInLightboxCard();
});

Then("I do not see the element Etherpad", () => {
	roomBoards.verifyEtherpadIsNotVisibleOnCard();
});

Then(
	"I enter the text {string} in the element Text with the visible inline CKEditor toolbar",
	(text) => {
		roomBoards.enterTextInTextElement(text);
	}
);

Then("I see the element Text {string} in the card", (text) => {
	roomBoards.verifyTextInCard(text);
});

Then("I re enter the text {string} in the element Text", (editedText) => {
	roomBoards.reEnterTextInTextElement(editedText);
});

When("I remove the text {string} in the element Text", (editedText) => {
	roomBoards.removeTextFromTextElement(editedText);
});

Then("I do not see the element Text in the card", (editedText) => {
	roomBoards.verifyTextElementNotInCard(editedText);
});

Then("I see the file type Video in the card", () => {
	roomBoards.verifyVideoFileInCard();
});

Then("I see the file type Audio in the card", () => {
	roomBoards.verifyAudioFileInCard();
});

When("I click outside of the card to save it", () => {
	roomBoards.clickOutsideToSaveCard();
});

When("I click on the icon Close on the fullscreen image", () => {
	roomBoards.clickCloseButtonOnFullScreenImage();
});

When("I click on icon Download in the fullscreen image", () => {
	roomBoards.clickDownloadIconOnFullScreenImage();
});

Then("I see the file type Image in the card", () => {
	roomBoards.verifyImageFileUploadedAsThumbnail();
});

When("I enter text in the textbox Alternative Text {string}", (altText) => {
	roomBoards.enterImageAltTextInCard(altText);
});

Then("I see the file type DOCX is uploaded in the card", () => {
	roomBoards.verifyDocxFileUploaded();
});

When("I do not see the element File", () => {
	roomBoards.shouldNotSeeFileElement();
});

When("I click on the three dot in the element File", () => {
	roomBoards.clickThreeDotMenuInFileElement();
});

When("I click on the three dot in the upload file element", () => {
	roomBoards.clickThreeDotMenuInUploadFileElement();
});

When("I click on the icon Download file", () => {
	roomBoards.downloadFileIcon();
});

When("I upload a file {string}", (fileName) => {
	roomBoards.uploadFileInCard(fileName);
});

When("I enter text in the textbox Caption {string}", (captionText) => {
	roomBoards.enterCaption(captionText);
});

Then("I see the file type PDF is uploaded in the card", () => {
	roomBoards.verifyPdfUploaded();
});

Then("I see the file {string} in a file element of the card", (fileName) => {
	roomBoards.seeFileNameInFileElement(fileName);
});

Then(
	"I see the file {string} with the caption {string} in a file element of the card",
	(fileName, caption) => {
		roomBoards.seeFileNameWithCaptionInFileElement(fileName, caption);
	}
);

Then("I see the empty file element in the card", () => {
	roomBoards.verifyEmptyFileElement();
});

Then("I do not see the empty file element in the card", () => {
	roomBoards.verifyEmptyFileElementIsNotVisible();
});

When("I click on the thumbnail Image in the card", () => {
	roomBoards.clickOnImageThumbnailInCard();
});

Then("I see the image in a lightbox", () => {
	roomBoards.verifyImageInLightbox();
});

Then("I see audio player", () => {
	roomBoards.verifyAudioPlayer();
});

Then("I see video player", () => {
	roomBoards.verifyVideoPlayer();
});

Then("I see the success alert message", () => {
	roomBoards.verifyShareImportBoardAlert();
});

Then("I click to uncheck Link valid for the same school", () => {
	roomBoards.uncheckLinkValidForSameSchool();
});

Then("I see an alert that importing the board is not allowed", () => {
	roomBoards.verifyShareImportBoardAlert();
});

Then("I see the result url text box in the modal", () => {
	roomBoards.verifySharedBoardResultUrlTextBox();
});

Then("I see the title in the import modal", () => {
	roomBoards.verifyImportDialog();
});

Then("I see the title in the share modal", () => {
	roomBoards.verifyShareModalTitle();
});

Then("I see the two options in the editing settings modal", () => {
	roomBoards.verifyOptionInEditingSettingsModal("1");
	roomBoards.verifyOptionInEditingSettingsModal("2");
});

Then("I see the button {string} in the editing settings modal", (buttonText) => {
	roomBoards.verifyButtonInEditingSettingsModal(buttonText);
});

When("I click on the button {string} in the editing settings modal", (buttonText) => {
	roomBoards.clickButtonInEditingSettingsModal(buttonText);
});

Then("I see the button Add column in the course board", () => {
	roomBoards.verifyAddNewColumnButtonInRoomBoard(true);
});

Then("I see a warning modal for the board must first be published", () => {
	roomBoards.seeWarningModalForUnpublishedBoard();
});

Then("I see the button Add column in the course board is not visible", () => {
	roomBoards.verifyAddNewColumnButtonInRoomBoard(false);
});

When("I click the option {string}", (option) => {
	roomBoards.clickOptionInEditingSettingsModal(option);
});

Then("I see the information box in share modal", () => {
	roomBoards.verifyShareInformationBox();
});

Then("I see the button Cancel in the share modal", () => {
	roomBoards.verifyCancelButtonInShareModal();
});

Then("I see the option {string} is selected", (option) => {
	roomBoards.verifyOptionIsSelectedInEditingSettingsModal(option);
});

Then("I see the Dialog to import", () => {
	roomBoards.verifyImportDialog();
});

When("I select the room from the room list in the modal", () => {
	roomBoards.selectRoomForImport();
});

When("I click on the Continue button in the modal", () => {
	roomBoards.clickContinueOnImportModal();
});

When(
	"I enter a new name for the imported board {string} in the modal",
	(importBoardName) => {
		roomBoards.enterNewBoardNameForImport(importBoardName);
	}
);

When("I click on the button Import in the import modal", () => {
	roomBoards.clickImportOnModal();
});

When("I click on the button Import in the import card modal", () => {
	roomBoards.clickOnImportButtonInImportCardModal();
});

When("I click on the button Move in the move Card modal", () => {
	roomBoards.clickOnMoveButtonInMoveCardModal();
});

Then("I see the Share settings dialog", () => {
	roomBoards.seeShareSettingsDialog();
});

Then("I see the Editing settings dialog", () => {
	roomBoards.seeEditingSettingsDialog();
});

Then("I see the checkbox Link valid for the same school is by default checked", () => {
	roomBoards.verifySameSchoolLinkCheckboxChecked();
});

Then("I see the checkbox Link valid for 21 days is by default checked", () => {
	roomBoards.verify21DaysLinkCheckboxChecked();
});

When("I click on the button Continue", () => {
	roomBoards.clickContinueButtonInShareSettingsDialog();
});

Then("I see the Share via modal", () => {
	roomBoards.verifyShareViaModal();
});

Then("I see the option Share via Email", () => {
	roomBoards.verifyShareViaEmailOption();
});

Then("I see the option Copy link", () => {
	roomBoards.verifyCopyLinkOption();
});

Then("I see the option {string}", (option) => {
	roomBoards.verifyEditingSettingOption(option);
});

Then("I see the {string} option has {string} label", (option, label) => {
	roomBoards.verifyFirstOptionHasDefaultSettingLabel(option, label);
});

Then("I see the option Scan QR Code", () => {
	roomBoards.verifyScanQRCodeOption();
});

When("I click on the option Edit in the three dot menu on the card", () => {
	roomBoards.clickEditOptionInCardThreeDot();
});

When("I click on the three dot on the card", () => {
	roomBoards.clickOnThreeDotInCard();
});

When("I click on the fullscreen icon on the card", () => {
	roomBoards.clickOnFullscreenIconOfCard();
});

Then("a lightbox opens with the title {string}", (title) => {
	roomBoards.seeCardDetailViewLightboxWithTitle(title);
});

Then("I see etherpad in lightbox", () => {
	roomBoards.seeEtherpadInLightbox();
});

Then("I see folder named {string} in lightbox", (folderName) => {
	roomBoards.seeFolderInLightbox(folderName);
});

Then("I do not see folder named {string} in lightbox", (folderName) => {
	roomBoards.doNotSeeFolderInLightbox(folderName);
});

Then("I see file {string} in lightbox", (fileName) => {
	roomBoards.seeFileInLightbox(fileName);
});

When("I click on the three dot menu in the video conference element", () => {
	roomBoards.clickThreeDotMenuInVideoConferenceElement();
});

When("I click on the option Delete in the three dot menu", () => {
	roomBoards.clickDeleteOptionInThreeDotMenu();
});

Then("I see the dialog Confirm deletion", () => {
	roomBoards.verifyDeleteConfirmationDialogVisible();
});

When("I click on the button Delete in the confirmation dialog", () => {
	roomBoards.clickDeleteButtonInConfirmationDialog();
});

Then("I do not see the video conference element", () => {
	roomBoards.verifyVideoConferenceElementNotVisible();
});

Then(
	"I see the moderator approval checkbox is checked in the video conference start modal",
	() => {
		roomBoards.verifyModeratorApprovalCheckboxCheckedInBBBModal();
	}
);

Then("I see the dialog box for element selection", () => {
	roomBoards.seeElementSelectionDialog();
});

When("I click on the button Close in the dialog Add Element", () => {
	roomBoards.clickCloseButtonOnElementSelectionDialog();
});

Then("I do not see the dialog Add Element in the card", () => {
	roomBoards.doNotSeeElementSelectionDialog();
});

Then("I see the dialog Add Element in the card", () => {
	roomBoards.seeElementSelectionDialog();
});

When("I enter the video conference title {string}", (videoConferenceTitle) => {
	roomBoards.enterVideoConferenceTitle(videoConferenceTitle);
});

Then("I see the video conference element added in the card", () => {
	roomBoards.verifyVideoConferenceElementAddedInCard();
});

Then(
	"I see the title {string} in the video conference element",
	(videoConferenceTitle) => {
		roomBoards.verifyTitleInVideoConferenceElement(videoConferenceTitle);
	}
);

When("I click on the video conference element in the card", () => {
	roomBoards.clickVideoConferenceElementInCard();
});

Then("I see the modal to start the video conference", () => {
	roomBoards.seeVideoConferenceStartDaialog();
});

Then("I do not see the modal to start the video conference", () => {
	roomBoards.doNotSeeVideoConferenceStartDaialog();
});

Then(
	"I see the button create in the video conference creation modal to start the call",
	() => {
		roomBoards.seeCreateButtonInVideoConferenceDialog();
	}
);

Then(
	"I click on the button cancel in the video conference creation modal to go back to the card",
	() => {
		roomBoards.clickCancelButtonInVideoConferenceCreationModal();
	}
);

Then("I see multi-column board tile in the rooms details page", () => {
	roomBoards.verifyMultiColumnBoardTileVisibleOnRoomDetailsPage();
});

Then("I see copied multi-column board tile in the rooms details page", () => {
	roomBoards.verifyMultiColumnBoardTileVisibleOnRoomDetailsPage();
});

Then("I see copied single-column board tile in the room details page", () => {
	roomBoards.verifySingleColumnBoardTileVisibleOnRoomDetailsPage();
});

Then("I do not see single-column board tile in the room details page", () => {
	roomBoards.verifySingleColumnBoardTileNotVisibleOnRoomDetailsPage();
});

When("I click on the single-column board in the room detail page", () => {
	roomBoards.clickSingleColumnBoardInRoomDetailPage();
});

When("I click on the button Open on multi-column board in the room detail page", () => {
	roomBoards.clickMultiColumnBoardInRoomDetailPage();
});

Then("I do not see the chip Draft", () => {
	// Method to verify the Draft chip is not visible
	roomBoards.verifyDraftChipNotVisible();
});

Then("I see the chip Draft", () => {
	roomBoards.verifyChipDraftVisible();
});

When("I click on the breadcrumb to navigate to the room detail page", () => {
	roomBoards.clickOnBreadcrumbToNavigateToRoomDetail();
});

Then("I see the dialog box to select the Board type", () => {
	roomBoards.seeColumnBoardDialogBox();
});

When("I click on button to add multi-column board", () => {
	roomBoards.clickOnButtonToAddMultiColumnBoard();
});

When("I click on button to add single-column board", () => {
	roomBoards.clickOnButtonToAddSingleColumnBoard();
});

Then("I see the page board details", () => {
	roomBoards.seeNewRoomBoardCreatePage();
});

Then("I do not see the page board details", () => {
	roomBoards.doNotSeeNewRoomBoardCreatePage();
});

When("I click on the three dot menu in room board title", () => {
	roomBoards.clickOnThreeDotMenuInRoomBoardTitle();
});

Then("I change the default room board title to {string}", (boardTitle) => {
	roomBoards.enterRoomBoardTitle(boardTitle);
});

When("I click on the page outside of the title of the board", () => {
	roomBoards.clickOutsideTheTitleToSaveTheModifiedTitle();
});

Then("I see my room board is named {string}", (boardTitle) => {
	roomBoards.seeUpdatedRoomBoardTitle(boardTitle);
});

When("I click on delete in board menu", () => {
	roomBoards.clickOnDeleteInBoardMenu();
});

Then("I see the button to cancel the dialog", () => {
	roomBoards.seeBtnDialogCancel();
});

When("I click on the button to cancel the deletion", () => {
	roomBoards.clickOnBtnDialogCancel();
});

Then("I see the board {string} on the room overview page", (boardTitle) => {
	roomBoards.seeBoardOnRoomDetailPage(boardTitle);
});

When("I click on the board {string} on the room overview page", (boardTitle) => {
	roomBoards.clickOnBoard(boardTitle);
});

Then("I see the button to confirm the dialog", () => {
	roomBoards.seeBtnDialogConfirmDelete();
});

When("I click on the button Delete in the dialog", () => {
	roomBoards.clickBtnDialogConfirmDelete();
});

Then("I do not see the board {string} in the room", (boardTitle) => {
	roomBoards.doNotSeeBoardOnRoomDetailPage(boardTitle);
});

Then("I see a folder with name {string} in the card", (folderTitle) => {
	roomBoards.seeFolderElementWithTitle(folderTitle);
});

Then(
	"I see folder size and number of files {string} in the folder element in the card",
	(folderDetails) => {
		roomBoards.seeFolderElementWithSizeAndNumberOfFiles(folderDetails);
	}
);

When("I click on the folder {string} in the card", (folderTitle) => {
	roomBoards.clickFolderElementWithTitle(folderTitle);
});

Then("I see page Folder content for {string}", (folderTitle) => {
	roomBoards.seeFolderPageWithTitle(folderTitle);
});

Then("I see the trash bin page for folder {string}", (folderName) => {
	roomBoards.seeTrashBinPageForFolder(folderName);
});

Then("I see an info message {string}", (message) => {
	roomBoards.seeTrashInfoAlert(message);
});

Then("I see no table with files", () => {
	roomBoards.seeNoDataTable();
});

Then("I see button Add file", () => {
	roomBoards.seeBtnAddFile();
});

When("I click on button Add file", () => {
	globalActions.clickElementWithDataTestId("fab-add-files", "button");
});

When("I upload a file {string} to file folder", (fileName) => {
	roomBoards.uploadFileInFolder(fileName);
});

Then("I see file {string} with file size {string} in file list", (fileName, fileSize) => {
	roomBoards.seeFileInFolderList(fileName, fileSize);
});

Then("I see today as creation date of file {string}", (fileName) => {
	roomBoards.seeFileDateToday(fileName, "content-modified-at");
});

Then("I see today as deletion date of file {string}", (fileName) => {
	roomBoards.seeFileDateToday(fileName, "deleted-since");
});

Then("I see message Upload progress", () => {
	roomBoards.seeFileProgressMessage();
});

Then("I see links to change order for {string}", (headerLabels) => {
	roomBoards.seeHeaderLinksToChangeOrder(headerLabels);
});

When("I click on table header link {string}", (label) => {
	roomBoards.clickOnTableHeaderLink(label);
});

Then(
	"I see {string} and {string} on the first two positions",
	(firstElement, secondElement) => {
		roomBoards.checkOrderOfFirstTwoElements(firstElement, secondElement);
	}
);

When("I upload multiple files {string} to file folder", (uploadFiles) => {
	roomBoards.uploadMultipleFilesInFolder(uploadFiles);
});

Then("I see files {string} in file list", (uploadedFiles) => {
	roomBoards.seeMultipleFilesInFolderList(uploadedFiles);
});

Then("I do not see files {string} in file list", (uploadedFiles) => {
	roomBoards.doNotSeeMultipleFilesInFolderList(uploadedFiles);
});

When("I check the checkbox of file {string}", (fileName) => {
	roomBoards.checkCheckboxOfFile(fileName);
});

When("I uncheck the checkbox of file {string}", (fileName) => {
	roomBoards.uncheckCheckboxOfFile(fileName);
});

Then("I see checkboxes of files {string} are checked", (files) => {
	roomBoards.seeFileCheckboxesAreChecked(files);
});

Then("I see checkboxes of files {string} are unchecked", (files) => {
	roomBoards.seeFileCheckboxesAreUnchecked(files);
});

When("I click on button Action in the header of the list", () => {
	globalActions.clickElementWithDataTestId("action-menu-button");
});

When("I click on three dot menu in row of file {string}", (fileName) => {
	roomBoards.openThreeDotMenuForFileInFolder(fileName);
});

Then("I see confirmation modal for deleting the file", () => {
	rooms.seeConfirmationModalForFileDeletion();
});

Then("I see fab button Action at the top of the list", () => {
	globalAssertions.checkElementWithDataTestIdExists("action-menu-button");
});

Then("I do not see fab button Action at the top of the list", () => {
	globalAssertions.checkElementWithDataTestIdNotExists("action-menu-button");
});

When("I click on the three dot menu button next to the folder title", () => {
	globalActions.clickElementWithDataTestId("folder-menu");
});

Then("I do not see a folder element on board", () => {
	globalAssertions.checkElementWithDataTestIdNotExists("board-folder-element");
});

When("I click on the three dot menu of the folder in card", () => {
	roomBoards.openThreeDotMenuForFolderInCard();
});

Then("I see confirmation modal for deleting the file folder", () => {
	rooms.seeConfirmationModalForRoomDeletion();
});

Then("I see displayed number of checked files is {string}", (numberOfCheckedFiles) => {
	roomBoards.checkNumberOfCheckedFilesInFileFolder(numberOfCheckedFiles);
});

Then("I see modal Rename file", () => {
	roomBoards.seeModalRenameElement();
});

Then("I see modal Rename folder", () => {
	roomBoards.seeModalRenameElement();
});

When("I enter {string} in input field New name", (newName) => {
	roomBoards.enterNewElementNameInDialog(newName);
});

When("I clear input field New name", () => {
	roomBoards.clearNewElementNameInDialog();
});

When("I click on button Approve in modal", () => {
	roomBoards.clickOnConfirmOnModal();
});

When("I click on button Approve renaming file in modal", () => {
	roomBoards.clickOnConfirmRenamingFileInModal();
});

When("I click on button Approve in modal for deletion", () => {
	roomBoards.clickOnConfirmOnModalForDeletion();
});

When("I click on the name of file {string} in file list", (fileName) => {
	roomBoards.clickOnFileNameInFolder(fileName);
});

When("I enter name {string} for file folder in card", (newName) => {
	roomBoards.enterFolderNameInBoardCard(newName);
});

When("I clear folder name in card", () => {
	roomBoards.clearFolderNameInCard();
});

When("I click on the three dot menu in the H5P element", () => {
	roomBoards.openThreeDotMenuForH5PInCard();
});

Then("I do not see the element H5P", () => {
	roomBoards.verifyH5PElementIsNotVisible();
});

When("I click on the H5P element", () => {
	roomBoards.clickOnH5PElement();
});

When("I click on the option Edit in the three dot menu on the H5P element", () => {
	roomBoards.clickOnEditOptionInH5PThreeDotMenu();
});

Then("I see the H5P page", () => {
	roomBoards.seeH5PPage();
});

When("I copy the file path of the image file {string} from folder", (fileName) => {
	roomBoards.copyFilePathOfImageFileFromFolder(fileName);
});

When("I copy the file path of the image file {string} from the card", (fileName) => {
	roomBoards.copyFilePathOfImageFileFromCard(fileName);
});

Then("I see that image resource is available {string}", (fileName) => {
	roomBoards.verifyImageFileRessourceAvailable(fileName);
});

Then("I see that image resource is not available {string}", (fileName) => {
	roomBoards.verifyImageFileRessourceNotAvailable(fileName);
});

When("I click on the collabora file {string}", (fileName) => {
	roomBoards.clickCollaboraFile(fileName);
});

Then("I see the collabora Docx file type in the card", () => {
	roomBoards.verifyDocxFileUploaded();
});

Then("I see the file type XLSX is uploaded in the card", () => {
	roomBoards.verifyXlsxFileUploaded();
});

Then(
	"I see a validation error message {string} below the name field for file folder",
	(errorMessage) => {
		roomBoards.verifyNameFieldErrorMessage(errorMessage);
	}
);

When("I clear {string} from the file", (fileField) => {
	roomBoards.clearFileField(fileField);
});

Then(
	"I see a validation error message {string} below the name field for file card",
	(errorMessage) => {
		roomBoards.verifyFileFieldErrorMessage(errorMessage);
	}
);

When("I enter name {string} for file in card", (newName) => {
	roomBoards.enterFileNameInBoardCard(newName);
});

When("I click on the collabora file {string} in the file folder", (fileName) => {
	roomBoards.clickCollaboraFileInFileFolder(fileName);
});

When("I click the button Create document in file folder", () => {
	roomBoards.clickCreateDocumentButtonInFileFolder();
});

Then("I see the dialog box for create collabora document", () => {
	roomBoards.seeDialogBoxForCreateDocumentInFileFolder();
});

When(
	"I select document type {string} from the dialog box create collabora document",
	(documentType) => {
		roomBoards.selectDocumentTypeInCreateDocumentFileFolder(documentType);
	}
);

When(
	"I enter filename {string} in the dialog box create collabora document",
	(fileName) => {
		roomBoards.enterFileNameInCreateDocumentDialogFileFolder(fileName);
	}
);

When("I click on button Create document in file folder", () => {
	roomBoards.clickCreateButtonInDocumentDialogFileFolder();
});

When("I click on button Create in dialog create document", () => {
	roomBoards.clickCreateButtonInCreateDocumentDialog();
});

Then("I see the file type PPTX is uploaded in the card", () => {
	roomBoards.verifyPptxFileUploaded();
});

When("I click on the link Show trash bin", () => {
	roomBoards.clickShowTrashBinLink();
});

When("I click on the button Edit in the header", () => {
	roomBoards.clickEditButtonInHeader();
});

When("I click on the button View in the header", () => {
	roomBoards.clickViewButtonInHeader();
});

When("I click on the button Close in the lightbox header", () => {
	roomBoards.clickCloseButtonInLightbox();
});

When("I copy the URL of the current fullscreen card", () => {
	roomBoards.copyCurrentFullscreenCardURL();
});

When("I open copied URL", () => {
	roomBoards.openCopiedFullscreenCardURL();
});

Then("the lightbox switches to edit mode", () => {
	roomBoards.verifyLightboxInEditMode();
});

Then("the lightbox switches to view mode", () => {
	roomBoards.verifyLightboxInViewMode();
});

Then("I do not see the edit button in the lightbox header", () => {
	roomBoards.verifyEditButtonNotVisibleInLightbox();
});

Then("the lightbox is not visible anymore", () => {
	roomBoards.verifyLightboxNotVisible();
});

When("I click on the button Table of contents in the lightbox header", () => {
	roomBoards.clickTableOfContentsButtonInLightbox();
});

Then("I see the table of contents in the lightbox", () => {
	roomBoards.seeTableOfContentsInLightbox();
});

Then("I do not see the table of contents in the lightbox", () => {
	roomBoards.doNotSeeTableOfContentsInLightbox();
});

Then("I see the card {string} as current card in the table of contents", (cardTitle) => {
	roomBoards.seeCardAsCurrentInTableOfContents(cardTitle);
});

When("I click on the card {string} in the table of contents", (cardTitle) => {
	roomBoards.clickCardInTableOfContents(cardTitle);
});

Then("I see the entry {string} in the table of contents", (entryLabel) => {
	roomBoards.seeElementEntryInTableOfContents(entryLabel);
});

When("I click on the entry {string} in the table of contents", (entryLabel) => {
	roomBoards.clickElementEntryInTableOfContents(entryLabel);
});

Then(
	"I see the entry {string} as current location in the table of contents",
	(entryLabel) => {
		roomBoards.seeElementEntryAsCurrentLocationInTableOfContents(entryLabel);
	}
);

Then("I see the empty state in the table of contents", () => {
	roomBoards.seeEmptyStateInTableOfContents();
});

Then("I see the three dot menu next to the trash bin page title", () => {
	roomBoards.verifyTrashTitleMenuVisible();
});

Then("I do not see the three dot menu next to the trash bin page title", () => {
	roomBoards.verifyTrashTitleMenuNotVisible();
});

When("I click on the three dot menu next to the trash bin page title", () => {
	roomBoards.clickTrashTitleMenu();
});

Then("I see the permanent delete confirmation dialog for {string} files", (fileCount) => {
	roomBoards.verifyPermanentDeleteConfirmationDialog(fileCount);
});

Then("the confirm button in the permanent delete dialog is disabled", () => {
	roomBoards.verifyPermanentDeleteConfirmButtonDisabled();
});

When("I click the warning checkbox in the permanent delete dialog", () => {
	roomBoards.clickWarningCheckboxInPermanentDeleteDialog();
});

Then("the confirm button in the permanent delete dialog is enabled", () => {
	roomBoards.verifyPermanentDeleteConfirmButtonEnabled();
});

When("I confirm the permanent deletion", () => {
	roomBoards.clickConfirmInPermanentDeleteDialog();
});

When("I click on icon Plus in lightbox to add content into card", () => {
	roomBoards.clickPlusIconInLightboxToAddContentIntoCard();
});

When(
	"I click on the three dot menu in the column header at position {string}",
	(index) => {
		roomBoards.clickColumnMenuBtnAtPosition(index);
	}
);

When("I select the three dot menu action {string} on the column", (actionName) => {
	roomBoards.clickOnColumnThreeDotAction(actionName);
});

Then("I copy the column URL", () => {
	roomBoards.copyColumnURLInModal();
});

When("I open the shared URL for column", () => {
	roomBoards.openSharedColumnURL();
});

Then("I see the import column dialog", () => {
	roomBoards.verifyImportColumnDialogVisible();
});

When(
	"I select the room {string} from the room list in the column import modal",
	(roomName) => {
		roomBoards.selectRoomInImportColumnModal(roomName);
	}
);

When(
	"I select the board {string} from the board list in the column import modal",
	(boardTitle) => {
		roomBoards.selectBoardInImportColumnModal(boardTitle);
	}
);

When("I click on the button Import in the import column modal", () => {
	roomBoards.clickImportButtonInImportColumnModal();
});
