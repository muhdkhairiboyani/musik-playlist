Variables must be in Camel Case

Destructuring - use this method
Props - older method

<!-- TODO components -->
1. searchbar
    - UI DONE 
2. searchresult - Display the TrackList
    - UI DONE 
3. playlist - Display the TrackList
    - UI DONE 
4. tracklist - Lists the Tracks
    - UI DONE
    - imported into both SearchResults and PlayList
    - import Track into TrackList
5. track
    - UI done

<!-- TODO: Functionality -->

1. Managing Hooks (state hooks and effect hook)
    - State hook (helps us to manage data across the application lifecycle)
        - It can be managed globally; or
        - It can be managed locally (in its own component)

2. Prop-drilling
    - in the past, properties are returned as props
        - examples of accesing the properties: 
            - props.property_name1
            - props.property_name2
    - today, use the destructuring assignment to access a property
        - {property_name1, property_name2}
    - when accessing arrays, use the '?' to manage conditional rendering
    - In TrackList.js, we discovered:
        - Implicit return (ES6)
        - apply a key property to each element in a map function to render components.

<!-- TODO: To follow up -->

3. Apply a Search handler
    - Pass in the State to manage the search term
    - handler to manage the search function

4. Fetch results from Search handler
    - custom script to manage the fetch request to Spotify API

5. Saving a playlist by a custom name
