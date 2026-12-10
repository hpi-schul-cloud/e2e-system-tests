@regression_test
@stable_test
@group-A
@schedule_run
Feature: Board Import - To start the import of a board from a Padlet link

    As a teacher, I want to start the import of a Padlet from a link so that I get a copy of the Padlet.

    Scenario Outline: Teacher starts the import of two Padlets in a room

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

        # teacher imports the Padlet with the view Columns
        When I click on the button to import a board in the room
        Then I see the dialog to import a board
        When I enter the link '<columns_link>' in the board import dialog
        When I click on the button Import in the board import dialog
        Then I see the board import job has the status 'finished' within 90 seconds
        When I click on the button Close in the board import dialog

        # teacher imports the Padlet with the view Wall
        When I reload the page
        When I click on the button to import a board in the room
        Then I see the dialog to import a board
        When I enter the link '<wall_link>' in the board import dialog
        When I click on the button Import in the board import dialog
        Then I see the board import job has the status 'finished' within 90 seconds
        When I click on the button Close in the board import dialog

        # teacher sees the columns and a card of the Padlet with the view Columns
        When I reload the page
        When I click on the board '<columns_board_title>' in the room
        Then I see the page board details
        Then I see my room board is named '<columns_board_title>'
        Then I see a card titled '<columns_card_title>'
        Then I see a column with title '<first_column>' at position '0'
        Then I see a column with title '<third_column>' at position '2'

        # teacher sees the cards, the text, the colour, the image and the link of the Padlet with the view Wall
        When I click on the breadcrumb to navigate to the room detail page
        When I click on the board '<wall_board_title>' in the room
        Then I see the page board details
        Then I see my room board is named '<wall_board_title>'
        Then I see a card titled '<wall_card_title>'
        Then I see a rich text element with pattern '<wall_text>' at position '0' '0'
        Then I see the card at position '0' '4' has the background color '<wall_card_color>'
        Then I see the image '<wall_image_name>' in a file element of the card titled '<wall_card_title>'
        Then I see a link element with the address '<wall_link_url>' in the card titled '<wall_link_card_title>'

        # post-condition: teacher deletes room
        When I click on the breadcrumb to navigate to the room detail page
        When I click on three dot menu in room page
        When I select the three dot menu action 'delete'
        When I confirm the deletion in the room delete dialog
        Then I see the notification that the room is being deleted
        When I close the notification to delete the room at once
        Then I do not see '<room_name>' on room overview page

        # The checks expect the content of these Padlets. Do not change them.
        @school_api_test
        Examples:
            | teacher      | namespace | room_name            | columns_link                                                                                 | columns_board_title                          | first_column | third_column | columns_card_title | wall_link                                                  | wall_board_title | wall_card_title | wall_text | wall_card_color    | wall_image_name | wall_link_card_title | wall_link_url   |
            | teacher1_nbc | nbc       | CypressAut Room Name | https://padlet.com/eliaskeis/my-supercalifragilisticexpialidocious-padlet-s025kpuw3zlaz14xz0s1 | My supercalifragilisticexpialidocious padlet | Bilders      | Leer         | Falleros           | https://padlet.com/eliaskeis/test-wall-s025kppyrqcsvl7gu4on | Test Wall        | Oopsie          | Oh no!    | rgb(251, 233, 231) | img1.jpg        | FWU                  | https://fwu.de/ |
