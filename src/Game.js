import { connect } from 'react-redux';
import { Component } from 'react';
import { GameLayout } from './GameLayout';
import { playerStep, restartGame } from './actions';
export class GameContainer extends Component {
	render() {
		return (
			<GameLayout handleCellClick={this.props.handleCellClick} handleRestart={this.props.handleRestart} />
		);
	}
}

const mapDispatchToProps = (dispatch) => ({
	handleCellClick: (cellIndex) => dispatch(playerStep(cellIndex)),
	handleRestart: () => dispatch(restartGame()),
});

export const Game = connect(null, mapDispatchToProps)(GameContainer);
