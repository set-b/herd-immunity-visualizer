# Vaccine Herd Immunity Visualizer

## Description and Educational Purpose

This application illustrates the net-positive effect of vaccines on health outcomes of a given population when under the threat of infectious disease. 3D models of people are rendered onto the screen according to the user-specified population size, and various rates of infection, vaccination, and immunity levels are assigned according to the user's inputted parameters. Then a pandemic is simulated and the health outcomes of each person is evaluated with each passing day until there are no other exposed or infected persons left in the population and the pandemic has subsided.

## Setup

To run this program properly you must first ensure that all necessary dependencies have been installed. First, run the command `npm install` in the terminal application of your choice. Node Package Manager may need to be installed if this command is not recognized.

To run the program in a development environment, use the command `npm run dev`. A link will appear in the terminal which will lead the user to the corresponding localhost webpage where the app is running.

## Configuring the UI and Rendering the Population

The program starts with an empty screen and a UI displaying the different configurable controls for the visualizer. Below is an explanation of what each control does.

### Play/Pause

This button plays or pauses the visualizer. When the user has inputted all the intended values for each control, this button is clicked to start the visualizer and simulate the pandemic. It can also be clicked again to pause the visualizer if the user intends analyze the status of the current population before proceeding.

### Reset

When clicked, this button stops the visualizer simulation and clears the rendered population. The values inputted by the user are still preserved. This button prepares the visualizer for another simulation run. It's useful if the user discovers they inputted an incorrect value, or if there is difficulty rendering the population size.

### Speed

This dropdown menu item can be used to determine how fast the visualizer runs during the pandemic simulation. There are four options: 0.5x, 1x, 1.5x, and 2x. The selected speed affects how long it takes for all values to be calcuated and rendered onto the population and UI for each "Day", or perhaps more aptly named, "turn".

### Infection Rate

This controls the probability that an individual population pawn will become infected when exposed to another infected pawn. The higher the infection rate, the more likely a pawn will get infected when exposed, and the faster infection will spread throughout the population.

### Vaccination Rate

This controls the probability that a pawn will get vaccinated. The higher the vaccination rate, the more likely that a pawn will get vaccinated and become resistant in the following turns.

### Fatality Rate

This controls the probability that an infected will die in the following turns from disease. The higher the fatality rate, the more likely that a pawn will die.

### Immunocompromised Rate

This controls the probability that pawns with immunocompromised "immunityLevels" will appear when first rendering the population. Immunocompromised pawns are more likely to die when infected.

### Population Size

This controls the amount of population pawns rendered when the visualizer runs the simulation. Currently, it is recommended that no more than 200 pawns are rendered to safeguard performance.

### POPULATION STATUS

This contains the counts of pawns according to each color-coded status.

| Color | Status |
|-------|--------|
| Light Blue | Healthy |
| Yellow | Immunocompromised |
| Green | Resistant |
| Orange (Highlight) | Exposed |
| Red | Symptomatic |
| Dark Gray | Dead |

* Note that a "green highlight", indicating that a pawn has been vaccinated but it not yet developed immunity, has not been included in the count. This is to avoid confusing the user.

### Day

This counter shows the number of "days" or "turns" that have passed in the simulation run.

### ? Help

This button opens an alert showing a basic breakdown of what each interactive UI element does, similar to the README.

## Technologies Used

- Babylon.js
- Vite
- HTML/CSS

## Design Decisions

A 3d grid layout was used so that each pawn could be rendered in a performant manner and easily monitored by the user. The parameters for the UI were used so that the user could configure each control to simulate historic and hypothetical pandemic scenarios (i.e. small pox, covid, swine flu, etc.). Color-coding the pawns was essential to succinctly convey a complex and evolving situation to users in a digestible format. It is also useful as an educational tool, as colors are more memorable to young adults and children.

## Github

<https://github.com/set-b>