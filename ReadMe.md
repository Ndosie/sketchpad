# Sketchpad Project

A browser version of something like sketchpad. It creates a 16x16 grid  by default and allows the cells to change colors randomly when the user hovers the cell. It also allows the user to set the number of the size of the grid up to 100.

## Pseudocode Main Program:
1. Set a button to allow the user to change the size of the grid
2. Set the container with the width of 960px
3. Set the total grid size(16x16 default size)
4. Divide the container width by grid size (16 by default) to get the size of each cell
5. Create cell with width and height of the size of a cell minus 5px taken by the grid gap, set background color
6. Set the counter to one
7. Remove the content from the container
8. While the counter is smaller or equal to total grid size
  1. Append the cell to the container
9. When the user click button to change the grid size
10. Get size of the grid
11. If the size of the grid is  greater than 1 and less or equal to 100
  1. Repeat step 3 with the new size
12. If the size of the grid is less than 1 or greater than 100 tell the user to enter the size between 1 and 100.

## Pseudocode Hovering Functionality:
1. Set a collection of ten colors
2. When a user hover on a cell
3. Pick a color randomly and set it as its background color.


Go ahead and see by following this [link.](https://ndosie.github.io/sketchpad/)