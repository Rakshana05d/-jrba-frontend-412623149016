# Cart Bug Fix Documentation

| S.No | Function       | What the user sees                | Cause in the code | Fix | How I found it |
| 1    | addToCart      | Wrong product matching            | Used `=` instead of `===` | Corrected comparison operator |      Inspected the product matching condition. |
| 2    | addToCart      | Quantity does not increase        | Used `+` without assignment | Used `+= 1` | Added the same product twice and checked quantity. |
| 3    | removeFromCart | Multiple products disappear       | Missing delete count in `splice()` | Used `splice(index, 1)` | Tested removing one product. |
| 4    | getCartTotal   | Total calculation causes an error | Used `i <= cart.length` | Changed to `i < cart.length` | Checked the loop condition and tested total calculation. |
| 5    | renderCart     | Cart count shows product types instead of total quantity | Used `cart.length` | Added a loop to calculate total quantity | Added products with different quantities and checked the count. |
| 6    | removeFromCart | Cart display does not refresh after removal | Missing `renderCart()` call | Added `renderCart()` after successful removal | Removed a product and checked the updated count and total. |
