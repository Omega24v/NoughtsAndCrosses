import { Component } from 'react';
import { FieldLayout } from './FieldLayout';
import PropTypes from 'prop-types';

export class FieldContainer extends Component {
	render() {
		return <FieldLayout handleCellClick={this.props.handleCellClick} />;
	}
};

FieldContainer.propTypes = {
	handleCellClick: PropTypes.func.isRequired,
};
