@regression_test
@stable_test
@group-A
@schedule_run
Feature: Board Import - To start the import of a board from an export file

    As a teacher, I want to start the import of a board from an export file so that I get a copy of the board.

    Scenario Outline: Teacher starts a board import from an Edumaps export file in a room

        # pre-condition: teacher logs in
        Given I am logged in as a '<teacher>' at '<namespace>'
        Given the board import API is available

        # pre-condition: teacher creates a new room
        When I go to rooms overview
        When I click on FAB to create new room
        Then I see room creation page
        When I enter the room name '<room_name>'
        When I click on the button Save room
        Then I see the detail page of room '<room_name>'

        # teacher starts the import
        When I click on the button to import a board in the room
        Then I see the dialog to import a board
        When I select the file '<file>' in the board import dialog
        When I click on the button Import in the board import dialog

        # teacher closes the dialog while the import runs and the room shows the board when the import ends
        Then I see that the board import has started
        When I click on the button Close in the board import dialog
        Then I see the notification that the import of the board '<board_title>' ended within 90 seconds
        When I close the notification that the import of the board '<board_title>' ended
        Then I do not see a board import tile in the room
        Then I see the board '<board_title>' at position '0'

        # teacher opens the import report from the board tile
        When I open the import report of the board at position '0' in the room
        Then I see the board import report
        Then I see the card '<report_card_title>' with the result 'adjusted' in the board import report

        # teacher reads the import report on a phone
        When I change the screen to the size of a phone
        Then I see the board import report on the full screen
        Then I see the buttons of the board import report on the screen
        Then I see the counts of the board import report one below the other
        Then I see the cards of the board import report as a list that fits the screen
        Then I see the card '<report_card_title>' with the result 'adjusted' in the board import report
        When I change the screen back to the default size
        Then I see the cards of the board import report as a table

        # teacher opens the board from the report
        When I click on the button Open board in the board import report
        Then I see the page board details
        Then I see my room board is named '<board_title>'
        Then I see a card titled '<card_title>'
        Then I see a column with title '<first_column>' at position '0'
        Then I see the list item '<list_item>' in a 'bulleted' list in the card titled '<formatted_card_title>'
        Then I see the list item '<list_item>' in a 'numbered' list in the card titled '<formatted_card_title>'
        Then I see the image '<image_file_name>' in a file element of the card titled '<image_card_title>'
        Then I see the file '<pdf_file_name>' in a file element of the card
        Then I see the video '<video_file_name>' in a file element of the card
        Then I see the file '<h5p_file_name>' with the caption '<h5p_caption>' in a file element of the card
        Then I see a link element with the address '<qr_code_address>' in the card titled '<qr_code_card_title>'
        Then I see an Etherpad element in the card titled '<team_text_card_title>'
        Then I do not see a link element in the card titled '<team_text_card_title>'
        Then I see a column with title '<fourth_column>' at position '3'
        Then I see a rich text element with pattern '<fourth_column_text>' at position '3' '0'

        # post-condition: teacher deletes room
        When I click on the breadcrumb to navigate to the room detail page
        When I click on three dot menu in room page
        When I select the three dot menu action 'delete'
        Then I see confirmation modal for deleting the room
        When I click on delete button in confirmation modal
        Then I do not see '<room_name>' on room overview page

        # The checks expect the content of the export file. The file is the export of our Edumaps test board.
        # The card report_card_title has a password. The import leaves the password out and adds a note.
        @school_api_test
        Examples:
            | teacher      | namespace | room_name            | file                   | board_title | first_column | fourth_column     | card_title | fourth_column_text              | formatted_card_title | list_item | image_card_title  | image_file_name | pdf_file_name           | video_file_name                         | qr_code_card_title | qr_code_address | team_text_card_title | h5p_file_name            | h5p_caption | report_card_title   |
            | teacher1_nbc | nbc       | CypressAut Room Name | edumaps-testboard.json | Testboard   | 💡 Basics    | Unsupported stuff | Colorful!  | Comments, likes and evaluations | Auswahl              | Zwei      | Logo in der Mitte | SVS.png         | 1853094538484257625.pdf | Screencast_From_2026-11-30_16-09-31.mp4 | Testbox            | https://fwu.de/ | Collaboration        | 11379516270189492021.h5p | Flashcards  | Password protection |
