/* Returns an HTML template based on the current view on the watch.
 * In:
 *   translate('[viewMode'):
 *   - '1' for the always-on display/low power mode
 *   - '2' for the preview on the watch's list of faces
 *   - '3' for complication customization
 *   - anything else for the main watch face
 */
function getUserInterface() {
  var view = 'wf';
  switch (+translate('[viewMode]')) {
    case 1:
      view = '{{DISPLAY_ID}}' == 'q' ? 'wf-lowp-q' : 'wf-lowp-no';
      break;
    case 2:
      view = 'wf-preview';
      break;
    default:
      view = 'wf';
      break;
  }
  return {
    template: view
  };
}