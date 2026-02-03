import React from 'react'
import './SearchResults.css'
import TrackList from '../tracklist/TrackList.js'


export default function SearchResults({searchResults, addTrack}) {
  return (
    <div className="SearchResults">
        <h2>Results</h2>
        {/* Add a TrackList component */}
        <TrackList 
        listResults = {searchResults}
        remove = {false}
        addTrack = {addTrack}
        />
    </div>
  )
}