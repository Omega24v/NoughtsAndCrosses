import { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { selectField } from '../../selectors/select-field';

export class FieldLayoutContainer extends Component {
	render() {
		return (
			<div className="grid w-[min(100%,336px)] aspect-square grid-cols-3 grid-rows-3 gap-2 mx-auto">
				{this.props.field.map((cell, index) => {
					return (
						<button
							key={index}
							className="border-[1px] border-solid border-[var(--line)] rounded-lg bg-[#edf3f0] text-[var(--ink)] grid place-items-center text-[3rem] font-bold leading-none cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-[ease] hover:border-[#a9beb5] hover:bg-[#e2ece7] active:scale-[0.97] focus-visible:outline-[3px] focus-visible:outline focus-visible:outline-[#e8a36d] focus-visible:outline-offset-2 data-[mark='X']:text-[var(--mark-x)] data-[mark='O']:text-[var(--mark-o)]"
							data-mark={cell || undefined}
							onClick={() => this.props.handleCellClick(index)}
						>
							{cell}
						</button>
					);
				})}
			</div>
		);
	}
}

const mapStateToProps = (state) => ({
	field: selectField(state)
})

export const FieldLayout = connect(mapStateToProps)(FieldLayoutContainer);

FieldLayout.propTypes = {
	handleCellClick: PropTypes.func.isRequired,
};
