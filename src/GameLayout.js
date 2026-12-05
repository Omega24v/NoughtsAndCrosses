import { InformationContainer } from './components/Informaiton/InformationContainer';
import { FieldContainer } from './components/Field/FieldContainer';
import { Component } from 'react';
import PropTypes from 'prop-types';

export class GameLayout extends Component {
	render() {
		return (
			<div className="w-[min(100%,390px)] max-[420px]:pt-6 max-[420px]:px-4 max-[420px]:pb-[18px] text-center mx-auto py-7 px-6 border-solid border-[1px] border-[var(--line)] rounded-lg shadow-[0_16px_40px_#243a3517] grid justify-items-center gap-[22px] bg-[var(--surface)]">
				<InformationContainer />
				<FieldContainer handleCellClick={this.props.handleCellClick} />
				<button
					className="min-h-11 px-5 border-0 rounded-md bg-[var(--accent)] text-white font-[inherit] text-base font-bold cursor-pointer transition-[background-color,transform] duration-[160ms] ease-[ease] hover:bg-[#1f3f37] active:translate-y-[1px] focus-visible:outline-[#e8a36d] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]"
					onClick={this.props.handleRestart}
				>
					Начать заново
				</button>
			</div>
		);
	}
}

GameLayout.propTypes = {
	handleCellClick: PropTypes.func.isRequired,
	handleRestart: PropTypes.func.isRequired,
};
