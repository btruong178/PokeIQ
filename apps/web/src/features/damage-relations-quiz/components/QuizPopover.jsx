/**
 * @file Renders contextual quiz help for mouse, keyboard, and touch interactions.
 * @module QuizPopovers
 */
import { OverlayTrigger, Popover } from 'react-bootstrap'
import { FaInfoCircle } from 'react-icons/fa'
import { Button } from 'react-bootstrap';
import './QuizPopover.css'

/**
 * Opens contextual help on hover or keyboard focus.
 * @param {Object} props - Popover settings.
 * @param {React.ReactNode} props.header - Heading content.
 * @param {React.ReactNode} props.text - Body content.
 * @param {string} [props.placement=bottom] - Placement relative to the trigger.
 * @param {string} [props.className] - Optional CSS class for the trigger.
 * @returns {React.ReactElement} The help trigger and popover.
 */
export function HoverPopover({
    header,
    text,
    placement = 'bottom',
    className,
}) {
    const renderPopover = (props) => {
        return (
            <Popover id="hover-popover" {...props}>
                <Popover.Header className="hover-popover-header">{header}</Popover.Header>
                <Popover.Body className="hover-popover-text">{text}</Popover.Body>
            </Popover>
        )
    }

    return (
        <OverlayTrigger
            placement={placement}
            trigger={['hover', 'focus']}
            delay={{ show: 300, hide: 300 }}
            overlay={renderPopover}
            container={document.body}
        >
            <span className={className} style={{ cursor: 'pointer', display: 'inline-block' }}>
                <FaInfoCircle />
            </span>
        </OverlayTrigger>
    )
}

/**
 * Opens contextual help on click or tap.
 * @param {Object} props - Popover settings.
 * @param {React.ReactNode} props.header - Heading content.
 * @param {React.ReactNode} props.text - Body content.
 * @param {string} [props.placement=bottom] - Placement relative to the trigger.
 * @param {string} [props.className] - Optional CSS class for the trigger.
 * @returns {React.ReactElement} The help trigger and popover.
 */
export function ClickPopover({
    header,
    text,
    placement = 'bottom',
    className,
}) {
    const renderPopover = (props) => {
        return (
            <Popover id="hover-popover" {...props}>
                <Popover.Header as="h3">{header}</Popover.Header>
                <Popover.Body>
                    {text}
                </Popover.Body>
            </Popover>
        )
    }

    return (
        <OverlayTrigger
            placement={placement}
            trigger={['click']}
            overlay={renderPopover}
            container={document.body}
        >
            <span
                className={className}
                style={{ cursor: 'pointer', display: 'inline-block' }}
            >
                <FaInfoCircle />
            </span>
        </OverlayTrigger>
    )
}