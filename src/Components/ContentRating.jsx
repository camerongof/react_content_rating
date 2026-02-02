
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
        likes: 0,
        dislikes: 0,
        totalRatings: 0,
        //event handlers
        // arrow functions will be called when user clicks 'like' or 'dislike' buttons
        // utilizing the setState method to update the components state
        // previous state is accessed, which holds the component state before an update
        // like and dislike state counter is incremented and set as the new value
        handleLike:() => {
            // logic to increase counter within the componenet state
            this.setState((prevState) => ({
                likes: prevState.likes + 1,
                totalRatings: prevState.totalRatings + 1
            }));
        },

        handleDislike:() => {
            this.setState((prevState) => ({
                dislikes: prevState.dislikes + 1,
                totalRatings: prevState.totalRatings + 1
            }));
        }
    };
  }
  render() {
    return (
     <>
     <div className='content-rating'>
        <p>
            text relating to content users might rate
        </p>
        <div className='rating-buttons'>
            <button className="like-button" onClick={this.state.handleLike}>
                Like ({this.state.likes})
            </button>
            <button className="dislike-button" onClick={this.state.handleDislike}>
                Dislike ({this.state.dislikes})
            </button>
        </div>
        <p>
            Total Ratings: {this.state.totalRatings}
        </p>
     </div>
     </>
    );
  }
}

export default ContentRating;
