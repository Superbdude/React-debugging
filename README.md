# React Debugging Practice Application

This React application contains intentional bugs and issues designed to help you practice debugging with React Developer Tools.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install React Developer Tools**
   - **Browser Extension**: Install from Chrome Web Store or Firefox Add-ons
   - **Standalone Application**: 
     ```bash
     npm install -g react-devtools
     ```

3. **Start the Application**
   ```bash
   npm start
   ```

4. **Open React Developer Tools**
   - In browser: Open Developer Tools (F12) and look for "Components" and "Profiler" tabs
   - Standalone: Run `react-devtools` in terminal and it will auto-connect

## Intentional Bugs and Issues to Debug

### 1. **Data Type Issues**
- **Location**: `App.js` - user state initialization
- **Issue**: Age is stored as string instead of number
- **Symptoms**: Birth year calculation shows incorrect results
- **Debug with React DevTools**: Inspect the App component's state to see the data types

### 2. **Uninitialized State**
- **Location**: `App.js` - count state
- **Issue**: Counter starts as `undefined` instead of 0
- **Symptoms**: Counter displays "undefined" initially
- **Debug with React DevTools**: Check the Counter component props and App component state

### 3. **Missing Object Properties**
- **Location**: `App.js` - todos array
- **Issue**: One todo item missing `id` property
- **Symptoms**: Toggle/Delete functions won't work for one item
- **Debug with React DevTools**: Examine the todos array structure in state

### 4. **Incorrect Logic**
- **Location**: `App.js` - incrementCounter function
- **Issue**: Uses `count + count` instead of `count + 1`
- **Symptoms**: Counter increments by doubling instead of adding 1
- **Debug with React DevTools**: Watch state changes when clicking increment

### 5. **Type Conversion Issues**
- **Location**: `UserProfile.js` - form handling
- **Issue**: Age remains string after form input
- **Symptoms**: Birth year calculation continues to be wrong after editing
- **Debug with React DevTools**: Compare form data before and after submission

### 6. **String vs Number Operations**
- **Location**: `UserProfile.js` - age calculation
- **Issue**: String subtraction in birth year calculation
- **Symptoms**: Wrong birth year display
- **Debug with React DevTools**: Inspect the calculated values

### 7. **Key Prop Issues**
- **Location**: `TodoList.js` - todo rendering
- **Issue**: Using array index as key and some items missing unique ids
- **Symptoms**: React console warnings, potential rendering issues
- **Debug with React DevTools**: Check component keys and list behavior

### 8. **Undefined Value Display**
- **Location**: `Counter.js` - count display
- **Issue**: Shows "undefined" when count is not initialized
- **Symptoms**: "Count: undefined" appears initially
- **Debug with React DevTools**: Trace the count prop from parent to child

### 9. **Conditional Rendering Logic**
- **Location**: `Counter.js` - warning messages
- **Issue**: Conditions might not work as expected with undefined values
- **Symptoms**: Warning messages may not appear when expected
- **Debug with React DevTools**: Monitor prop changes and conditional rendering

## Debugging Process

### Step 1: Initial Inspection
1. Open the application in browser
2. Open React Developer Tools
3. Navigate to the "Components" tab
4. Explore the component tree structure

### Step 2: State Inspection
1. Select the `App` component
2. Examine the state values in the right panel
3. Note any unexpected data types or values
4. Look for missing or undefined values

### Step 3: Props Flow Analysis
1. Select child components (UserProfile, TodoList, Counter)
2. Check the props being passed down
3. Verify prop types match expected values
4. Trace data flow from parent to child

### Step 4: Interactive Debugging
1. Use the application features:
   - Edit user profile
   - Add/toggle/delete todos
   - Increment/decrement counter
2. Watch state changes in real-time
3. Identify unexpected behaviors

### Step 5: Component Re-rendering
1. Use the "Profiler" tab to monitor re-renders
2. Identify unnecessary re-renders
3. Check component update patterns

## Solutions

### Fix 1: Correct Data Types
```javascript
// In App.js, change:
const [user, setUser] = useState({
  name: 'John Doe',
  email: 'john@example.com',
  age: 25 // Number instead of string
});
```

### Fix 2: Initialize State Properly
```javascript
// In App.js, change:
const [count, setCount] = useState(0); // Initialize with 0
```

### Fix 3: Add Missing Properties
```javascript
// In App.js, change:
const [todos, setTodos] = useState([
  { id: 1, text: 'Learn React', completed: false },
  { id: 2, text: 'Practice debugging', completed: false },
  { id: 3, text: 'Master React DevTools', completed: true } // Add id
]);
```

### Fix 4: Correct Increment Logic
```javascript
// In App.js, change:
const incrementCounter = () => {
  setCount(count + 1); // Correct increment
};
```

### Fix 5: Handle Type Conversion
```javascript
// In UserProfile.js, change the handleSubmit function:
const handleSubmit = (e) => {
  e.preventDefault();
  const updatedUser = {
    ...formData,
    age: parseInt(formData.age) // Convert to number
  };
  onUpdateUser(updatedUser);
  setIsEditing(false);
};
```

### Fix 6: Use Proper Keys
```javascript
// In TodoList.js, change:
{todos.map((todo) => (
  <div key={todo.id} className="todo-item"> // Use unique id
    {/* ... */}
  </div>
))}
```

### Fix 7: Handle Undefined Values
```javascript
// In Counter.js, add fallback:
<div className="counter-display">
  Count: {count ?? 0} // Show 0 if undefined
</div>
```

## Advanced Debugging Techniques

1. **Search Components**: Use the search box in React DevTools to quickly find components
2. **Edit Props**: Right-click on props to edit them live for testing
3. **Source Maps**: Enable source maps to see original component names
4. **Hooks Inspection**: Expand hooks to see individual hook states
5. **Component Stack**: Use the component stack to trace error origins

## Verification Steps

After fixing each issue:
1. Refresh the application
2. Test the affected functionality
3. Verify no console errors or warnings
4. Confirm expected behavior in React DevTools
5. Check that data types are correct
6. Ensure proper component updates

## Additional Practice

Try these extra debugging scenarios:
1. Intentionally break prop passing and trace the errors
2. Add performance issues and use the Profiler to identify them
3. Create memory leaks and practice identifying them
4. Add nested component hierarchies and practice navigation

## Resources

- [React Developer Tools Documentation](https://react-devtools-experimental.netlify.app/)
- [React Debugging Guide](https://reactjs.org/docs/debugging.html)
- [Browser DevTools Integration](https://reactjs.org/blog/2019/08/15/new-react-devtools.html)
