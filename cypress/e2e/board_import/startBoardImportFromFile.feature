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

        # the import worker processes the import job
        Then I see the board import job has the status 'finished' within 90 seconds

        # teacher reloads the room page and sees the imported board
        When I click on the button Close in the board import dialog
        When I reload the page
        Then I see the board '<board_title>' at position '0'
        When I click on the board '<board_title>' in the room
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
        Then I see a link element with the address '<team_text_address>' in the card titled '<team_text_card_title>'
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
        @school_api_test
        Examples:
            | teacher      | namespace | room_name            | file                   | board_title | first_column | fourth_column     | card_title | fourth_column_text              | formatted_card_title | list_item | image_card_title  | image_file_name | pdf_file_name           | video_file_name                         | qr_code_card_title | qr_code_address | team_text_card_title | team_text_address                                     | h5p_file_name            | h5p_caption |
            | teacher1_nbc | nbc       | CypressAut Room Name | edumaps-testboard.json | Testboard   | 💡 Basics    | Unsupported stuff | Colorful!  | Comments, likes and evaluations | Auswahl              | Zwei      | Logo in der Mitte | SVS.png         | 1853094538484257625.pdf | Screencast_From_2026-11-30_16-09-31.mp4 | Testbox            | https://fwu.de/ | Collaboration        | https://team.edumaps.de/p/www_371448_84762_o4nzu9tdnc | 11379516270189492021.h5p | Flashcards  |
