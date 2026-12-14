/**
 * Keeps a crash inside the panel it happened in (QA BS-WP-02).
 *
 * Without a boundary, any render error unmounts the whole React tree: on the
 * settings page the owner was left with a blank page — no studio name, no
 * Disconnect, nothing to click — and the block showed only WordPress's generic
 * "This block has encountered an error". With it, the rest of the page keeps
 * working and the failed panel says what to do instead.
 *
 * Error boundaries must be class components; Component comes from wp.element,
 * never a bundled React (see src/admin/index.tsx).
 *
 * @package
 */

import { Notice } from '@wordpress/components';
import { Component } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import type { ReactNode } from 'react';

interface Props {
	children: ReactNode;
	/** What to show instead of the panel that failed. */
	fallback?: ReactNode;
}

interface State {
	failed: boolean;
}

export default class ErrorBoundary extends Component< Props, State > {
	state: State = { failed: false };

	static getDerivedStateFromError(): State {
		return { failed: true };
	}

	componentDidCatch( error: unknown ) {
		// eslint-disable-next-line no-console
		console.error( '[Book Surfer] A panel failed to render:', error );
	}

	render() {
		if ( ! this.state.failed ) {
			return this.props.children;
		}
		return (
			this.props.fallback ?? (
				<Notice status="error" isDismissible={ false }>
					{ __(
						'This part of the page could not be shown. Reload the page; you can still add booking forms with the [booksurfer] shortcode.',
						'book-surfer'
					) }
				</Notice>
			)
		);
	}
}
