# Cigna Impact Calculator

A modern, interactive calculator prototype built to demonstrate healthcare impact calculations. This project is designed to be easily portable to AVP/SwiftUI applications.

## 🚀 Features

- **Interactive UI**: Modern glass-morphism design with smooth animations
- **Real-time Calculations**: Dynamic impact calculations based on user inputs
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **SwiftUI-inspired Architecture**: Component structure designed for easy porting to SwiftUI

## 🛠 Tech Stack

- **React 18** with TypeScript for component-based architecture (mirrors SwiftUI Views)
- **Vite** for fast development and building
- **Tailwind CSS** for utility-first styling (similar to SwiftUI modifiers)
- **Framer Motion** for smooth animations (similar to SwiftUI animations)
- **Lucide React** for consistent iconography

## 📱 SwiftUI Compatibility

This prototype is designed with SwiftUI portability in mind:

- **Component Structure**: React components mirror SwiftUI View structure
- **State Management**: React hooks (`useState`) mirror SwiftUI `@State`
- **Styling Approach**: Tailwind utility classes mirror SwiftUI modifiers
- **Animation System**: Framer Motion patterns translate well to SwiftUI animations

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## 📊 Calculator Features

- **Age-based calculations** with slider inputs
- **Premium and deductible configuration**
- **Health behavior assessment**
- **Risk level evaluation**
- **Comprehensive results display** with:
  - Total investment calculation
  - Estimated savings projection
  - Health impact scoring
  - Detailed breakdown visualization
  - ROI analysis

## 🎨 Design System

The app uses a cohesive design system featuring:
- **Glass-morphism effects** for modern aesthetics
- **Smooth animations** and transitions
- **Accessible color palette** with Cigna brand colors
- **Responsive typography** using system fonts
- **Interactive feedback** for all user actions

## 🔧 Customization

The calculator logic is modular and easily customizable:
- Modify calculation algorithms in `ImpactCalculator.tsx`
- Adjust styling in `tailwind.config.js`
- Update component behavior in individual component files
- Add new input types in `InputField.tsx`

## 📱 Future AVP/SwiftUI Migration

Key considerations for porting to SwiftUI:
1. **State Management**: Convert React hooks to SwiftUI `@State` and `@StateObject`
2. **Navigation**: Implement SwiftUI NavigationView structure
3. **Animations**: Port Framer Motion animations to SwiftUI animation modifiers
4. **Styling**: Convert Tailwind classes to SwiftUI modifiers
5. **Data Flow**: Implement SwiftUI data binding patterns

This prototype provides a solid foundation for rapid development and testing before implementing the final SwiftUI version for AVP.
