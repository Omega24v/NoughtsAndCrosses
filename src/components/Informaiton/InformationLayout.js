import { Component } from 'react';
import { selectDraw, selectPlayer, selectWinner } from '../../selectors';
import { connect } from 'react-redux';

export class InformationLayoutContainer extends Component {
	render() {
		return (
			<div className="min-h-[30px] text-[1.2rem] text-[color:var(--muted-ink)] font-bold leading-[1.4]">
				{this.props.isDraw && this.props.haveWinner === null ? 'Ничья' : ''}
				{this.props.isDraw === false && this.props.haveWinner
					? `Победа ${this.props.haveWinner}`
					: ''}
				{this.props.isDraw === false && !this.props.haveWinner
					? `Ходит ${this.props.currentPlayer}`
					: ''}
			</div>
		);
	}
}

const mapStateToProps = (state) => ({
	haveWinner: selectWinner(state),
	isDraw: selectDraw(state),
	currentPlayer: selectPlayer(state),
});

export const InformationLayout = connect(mapStateToProps)(InformationLayoutContainer);
