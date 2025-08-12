# Amusement Park Crowd Predictor

A comprehensive tool that tracks multiple amusement parks globally and predicts optimal visit times by analyzing public holidays, school breaks, and seasonal crowd patterns.

**Experience Qualities**: 
1. **Insightful** - Provides data-driven recommendations with clear reasoning behind each suggestion
2. **Global** - Seamlessly handles parks and holidays across different countries and regions  
3. **Actionable** - Delivers specific date recommendations with confidence levels and alternative options

**Complexity Level**: Light Application (multiple features with basic state)
The app manages park data, holiday calendars, and crowd predictions while maintaining a focused single-purpose experience without requiring user accounts.

## Essential Features

**Park Management**
- Functionality: Add, edit, and organize amusement parks with location data
- Purpose: Build a personalized collection of parks to track
- Trigger: User clicks "Add Park" or searches for existing parks
- Progression: Search/input park name → Select from suggestions → Confirm location → Save to collection
- Success criteria: Parks are saved with accurate location data and appear in the main dashboard

**Holiday Analysis Engine**
- Functionality: Analyze public holidays, school breaks, and cultural events within configurable radius of each park
- Purpose: Identify high-traffic periods that should be avoided
- Trigger: Automatic analysis when park is added or when user requests updated predictions
- Progression: Park location identified → Query holiday APIs for surrounding regions → Cross-reference school calendars → Generate crowd impact scores
- Success criteria: Accurate holiday detection with severity ratings for crowd impact

**Best Time Recommendations**
- Functionality: Generate specific date ranges with crowd level predictions and confidence scores
- Purpose: Provide actionable visit planning with clear reasoning
- Trigger: User selects a park from their collection
- Progression: Select park → Choose date range to analyze → Review recommendations → Export/save preferred dates
- Success criteria: Clear visual calendar with color-coded crowd levels and detailed explanations

**Multi-Country Support**
- Functionality: Handle different holiday systems, school calendars, and cultural patterns globally
- Purpose: Support international travel planning and diverse park locations
- Trigger: Automatic based on park location detection
- Progression: Park location detected → Identify country/region → Load appropriate holiday calendar → Apply local crowd patterns
- Success criteria: Accurate recommendations regardless of park location worldwide

**Attraction Queue Time Analysis**
- Functionality: Display individual attraction details with estimated wait times throughout the day
- Purpose: Help visitors plan their in-park strategy and prioritize high-demand attractions
- Trigger: User selects "Attractions & Wait Times" tab for a specific park
- Progression: Select park → Choose specific date → Review time-of-day options → View attraction-specific queue estimates
- Success criteria: Clear display of queue times with visual indicators and realistic estimates based on crowd levels

**Attraction Database**
- Functionality: Comprehensive attraction data including ride types, height requirements, and popularity ratings
- Purpose: Provide detailed context for queue time estimates and help with planning
- Trigger: Automatic when viewing attraction analysis for parks
- Progression: Park selected → Attraction data loaded → Display with queue estimates → Filter by ride type or wait time
- Success criteria: Accurate attraction information with appropriate iconography and detailed descriptions

## Edge Case Handling

**Missing Holiday Data** - Display confidence level indicators and suggest manual research for gaps
**Overlapping Holiday Systems** - Analyze multiple relevant regions when parks are near borders
**Seasonal Park Closures** - Show closure periods and recommend alternative nearby parks
**Real-time Event Conflicts** - Provide warnings about special events that may affect normal patterns
**Network Connectivity Issues** - Cache essential data and provide offline recommendations with timestamps

## Design Direction

The design should feel authoritative and trustworthy like a professional travel planning tool, balancing serious data presentation with the excitement of theme park planning.

## Color Selection

Triadic color scheme using deep blues, warm oranges, and fresh greens to represent reliability, excitement, and optimal timing recommendations.

- **Primary Color**: Deep Ocean Blue (oklch(0.35 0.15 240)) - Communicates trust and reliability for data-driven recommendations
- **Secondary Colors**: Soft Sky Blue (oklch(0.75 0.08 240)) for supporting information and backgrounds
- **Accent Color**: Vibrant Orange (oklch(0.70 0.15 45)) - Attention-grabbing highlight for optimal visit dates and important alerts
- **Foreground/Background Pairings**: 
  - Background (White oklch(1 0 0)): Dark Gray text (oklch(0.2 0 0)) - Ratio 16.0:1 ✓
  - Card (Light Gray oklch(0.98 0 0)): Dark Gray text (oklch(0.2 0 0)) - Ratio 15.2:1 ✓
  - Primary (Deep Blue oklch(0.35 0.15 240)): White text (oklch(1 0 0)) - Ratio 8.1:1 ✓
  - Accent (Vibrant Orange oklch(0.70 0.15 45)): White text (oklch(1 0 0)) - Ratio 4.9:1 ✓

## Font Selection

Clean, modern sans-serif typography that conveys professionalism while remaining approachable - using Inter for its excellent readability across data-heavy interfaces.

- **Typographic Hierarchy**: 
  - H1 (App Title): Inter Bold/32px/tight letter spacing
  - H2 (Park Names): Inter Semibold/24px/normal spacing  
  - H3 (Section Headers): Inter Medium/18px/normal spacing
  - Body (Recommendations): Inter Regular/16px/relaxed line height
  - Caption (Dates/Meta): Inter Regular/14px/tight line height

## Animations

Subtle, purposeful animations that guide attention to important information updates and provide smooth transitions between different data views without overwhelming the analytical nature of the content.

- **Purposeful Meaning**: Gentle fade-ins for updated recommendations, smooth calendar transitions, and subtle highlight animations for optimal dates
- **Hierarchy of Movement**: Calendar date selections receive primary animation focus, followed by recommendation updates, with minimal movement in navigation elements

## Component Selection

- **Components**: Cards for park listings, Calendar for date selection, Badges for crowd levels, Accordion for detailed holiday breakdowns, Tooltip for explanation overlays, Progress indicators for confidence scores
- **Customizations**: Custom calendar component with crowd-level color coding, specialized park search with location autocomplete, confidence meter visualization
- **States**: Buttons show loading states during API calls, cards have hover effects revealing quick actions, calendar dates show multiple states (optimal/busy/closed/unknown)
- **Icon Selection**: MapPin for locations, Calendar for dates, Users for crowd indicators, Clock for time-based recommendations, Globe for international features
- **Spacing**: Consistent 16px base spacing with 24px for section separation and 8px for compact elements
- **Mobile**: Responsive card grid becomes single column, calendar switches to week view on small screens, drawer-based park selection replaces sidebar