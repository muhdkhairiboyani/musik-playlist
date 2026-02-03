import React from 'react'
import './Track.css'

export default function Track({ track, remove, addTrack, removeTrack }) {

    function handleAddTrack() {
        addTrack(track);
    }

    function handleRemoveTrack() {
        removeTrack(track);
    }

    return (
        // React fragment wrapped between the return <> and </> tags
        <>
            <div className="Track">
                <div className="Track-information">
                    <h3>
                        {track.name}  {/* <!-- track name will go here --> */}
                    </h3>
                    <p>
                        {track.artist} | {track.album} {/* <!-- track artist will go here--> | <!-- track album will go here --> */}
                    </p>
                </div>
                {(remove && track["name"] !== "No results found") && (<button className="Track-action" onClick={handleRemoveTrack}> - </button>)}
                {(!remove && track["name"] !== "No results found") && (<button className="Track-action" onClick={handleAddTrack}> + </button>)}
            </div>
        </>
    )
}