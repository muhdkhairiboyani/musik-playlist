import './App.css';
import SearchBar from './components/searchbar/SearchBar';
import SearchResults from './components/searchresults/SearchResults';
import Playlist from './components/playlist/Playlist';
import { useEffect, useState } from 'react';

function App() {

  // Manage the application's data using state hook
  const [data, setData] = useState([]);                            // constant data shall be used as the data to be searched on
  const [searchResults, setSearchResults] = useState([]);          // constant searchResults is initilized with an empty array (as a state hook)
  const [playlistTracks, setPlaylistTracks] = useState([]);        // constant playlistTracks stores the list of tracks to save
  const [searchTerm, setSearchTerm] = useState("");                // constant searchTerm to store the user input in the Searchbar
  const [playlistName, setPlaylistName] = useState("");            // constant playlistName to store the name of the playlist

  // Prepare the data for searching
  // via a useEffect hook
  useEffect(() => {
    setData([
      {
        id: 1,
        name: "Blinding Lights",
        artist: "The Weeknd",
        album: "After Hours",
        uri: "spotify:track:0VjIjWp9m6pZpXpLup3mDs"
      },
      {
        id: 2,
        name: "Save Your Tears",
        artist: "The Weeknd",
        album: "After Hours",
        uri: "spotify:track:5Yy9m6pZpXpLup3mDs0VjI"
      },
      {
        id: 3,
        name: "Anti-Hero",
        artist: "Taylor Swift",
        album: "Midnights",
        uri: "spotify:track:0VjIjWp9m6pZpXpLup3mDs"
      },
      {
        id: 4,
        name: "Shake It Off",
        artist: "Taylor Swift",
        album: "1989",
        uri: "spotify:track:39Yp9m6pZpXpLup3mDs0VjI"
      },
      {
        id: 5,
        name: "Cruel Summer",
        artist: "Taylor Swift",
        album: "Lover",
        uri: "spotify:track:1Bpv9m6pZpXpLup3mDs0VjI"
      },
      {
        id: 6,
        name: "Flowers",
        artist: "Miley Cyrus",
        album: "Endless Summer Vacation",
        uri: "spotify:track:0y9u89S9pE9pXpLup3mDs"
      },
      {
        id: 7,
        name: "Levitating",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        uri: "spotify:track:4D76S8bWy3dY9pXpLup3mDs"
      },
      {
        id: 8,
        name: "Don't Start Now",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        uri: "spotify:track:6PjdY0CKqYf44v9pXpLup3"
      },
      {
        id: 9,
        name: "As It Was",
        artist: "Harry Styles",
        album: "Harry's House",
        uri: "spotify:track:0UweKu2_2eK3P3pXpLup3m"
      },
      {
        id: 10,
        name: "Watermelon Sugar",
        artist: "Harry Styles",
        album: "Fine Line",
        uri: "spotify:track:4Zp9m6pZpXpLup3mDs0VjI"
      }
    ]);
  }, []);                                                         // An empty array implies that the rendered component should run the useEffect state ONLY ONCE

  // function to add a track 
  function addTrack(track){

    // find playlistTracks if it contains the track passed in
    const findTrack = playlistTracks.find(currentTrack => currentTrack.id === track.id);

    // if track is found, then we safely remove the track
    if(!findTrack)
      setPlaylistTracks([...playlistTracks, track]);
  }

  // function to remove a track 
  function removeTrack(track){

    // find playlistTracks if it contains the track passed in
    const findTrack = playlistTracks.find(currentTrack => currentTrack.id === track.id);

    // if track is not found, then we safely add the track
    // setPlaylistTracks with the filtered list of tracks that does not include the track that is found
    if(findTrack)
      setPlaylistTracks(playlistTracks.filter(currentTrack => currentTrack.id !== findTrack.id));
  }

  // function to handle search request
  function onSearchTerm(term){
    // 1. find the search term against data
    // 2. inject the results to searchResults
    // Search paramters: name: "Blinding Lights", artist: "The Weeknd", album: "After Hours"

    const lowerCaseTerm = term.toLowerCase()

    const results = data.filter(element => 
      String(element["name"]).toLowerCase().includes(lowerCaseTerm) ||
      String(element["artist"]).toLowerCase().includes(lowerCaseTerm) ||
      String(element["album"]).toLowerCase().includes(lowerCaseTerm)
    );
    
    if(!results.length){  // if no results found
      
      setSearchResults([{
          id: 0,
          name: "No results found",
          artist: "--",
          album: "--",
          uri: "--"
      }]);

    }
    else{
      
      // using the spread operator, we breakdown the ind. elements of the results {"a": "valA", "b": "valB"}, {"c": "valA", "d": "valB"}
      // then we put it back together as an array to be stored in searchResults 
      setSearchResults([...results]); 
    
    }
  }

  // function to save the playlist to LOCAL STORAGE
  function onSavePlayListTracks(){
    const localstorage = window.localStorage;
    localstorage.setItem(playlistName, JSON.stringify(playlistTracks));

    window.alert("Playlist saved to Local Storage!");
    setSearchResults([]);
    setPlaylistTracks([]);
    setPlaylistName("");
  }

  return (
    // React Fragment wrapped between the return ( ) statement
    <>
      <h1>Ja<span className='highlight'>mmm</span>ing</h1>
      <div className='App'>
      <SearchBar
        searchTerm = {searchTerm}
        setSearchTerm = {setSearchTerm}
        onSearchTerm={onSearchTerm}
      />   
        <div className='App-playlist'>
          <SearchResults 
            searchResults = {searchResults}                       // property searchResults used by component SearchResults
            addTrack = {addTrack}
          />
          <Playlist
            playlistTracks = {playlistTracks}                     // property playlistTracks used by component Playlist
            removeTrack = {removeTrack}
            playlistName = {playlistName}
            setPlaylistName = {setPlaylistName}
            onSavePlayListTracks = {onSavePlayListTracks}
          />
        </div>
      </div>   
    </>
  );
}

export default App;