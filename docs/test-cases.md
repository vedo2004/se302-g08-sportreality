# Test cases

## Search (Vedad)

Precondition for all cases: guest user, popups closed, home page open.

| ID | Objective | Test data | Steps | Expected result | Basis | Actual result | Status | Automated |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 (smoke) | Exact product code finds that product | Code of any product in the shop | 1. Open a product and copy its code (Šifra artikla)<br>2. Click the search icon<br>3. Enter the code and press Enter | Only that product is shown | Help page: search by product code or name | Exactly 1 product for KI5271 (adidas Initiation) | Pass | Yes |
| TC-02 | Brand name returns only that brand | adidas | 1. Click the search icon<br>2. Enter "adidas" and press Enter<br>3. Check the brand of every product on the first page | Every product on the first page is adidas | Help page: search by product name. Assumption: the brand is part of the name | All 24 products on the first page were adidas | Pass | Yes |
| TC-03 | Upper and lower case give the same number | adidas, ADIDAS | 1. Search for "adidas" and note the number of products<br>2. Search for "ADIDAS" and note the number<br>3. Compare the two numbers | Both numbers are the same and greater than 0 | Assumption: upper or lower case does not change the meaning of a word | 746 products for both (1. January 2027, stock may change) | Pass | Yes |
| TC-04 | Unknown word shows a message | nepostojeciproizvod123 | 1. Click the search icon<br>2. Enter the word and press Enter | A message says that no products were found, and no products are shown | Assumption: when nothing matches, the user must be told | "Za izabrane kriterijume nisu pronađeni proizvodi!" and 0 products | Pass | Yes |
| TC-05 | Empty search | Empty field | 1. Click the search icon<br>2. Press Enter without typing<br>3. Note the number of products<br>4. Open /proizvodi and compare the number | Same number as on /proizvodi, and no error | Assumption: with no search word, nothing is filtered out | 4154 products, the same as on /proizvodi | Pass | No |
| TC-06 | Shortest text that gives suggestions | 0, 1 and 2 letters: empty, n, ni | 1. Click the search icon<br>2. Look at the suggestions after each letter | 0 letters: no products suggested<br>1 and 2 letters: products suggested | Assumption: the help page gives no minimum length, so 1 letter is valid | Nothing for 0 letters; suggestions for "n" and "ni" | Pass | No |