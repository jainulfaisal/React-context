import './index.css'
import ConfigurationContext from '../../context/ConfigurationContext'

const ConfigurationController = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {
        showContent,
        showLeftNavbar,
        showRightNavbar,
        onToggleShowContent,
        onToggleShowLeftNavbar,
        onToggleShowRightNavbar,
      } = value
      return (
        <div className="configuration-controller-container">
          <h1 className="layout-heading">Layout</h1>
          <div className="checkboxes-container">
            <div className="checkbox-container">
              <input
                type="checkbox"
                id="content"
                className="checkbox"
                checked={showContent}
                onChange={onToggleShowContent}
              />
              <label htmlFor="content" className="checkbox-label">
                Content
              </label>
            </div>
            <div className="checkbox-container">
              <input
                type="checkbox"
                id="left-navbar"
                className="checkbox"
                checked={showLeftNavbar}
                onChange={onToggleShowLeftNavbar}
              />
              <label htmlFor="left-navbar" className="checkbox-label">
                Left Navbar
              </label>
            </div>
            <div className="checkbox-container">
              <input
                type="checkbox"
                id="right-navbar"
                className="checkbox"
                checked={showRightNavbar}
                onChange={onToggleShowRightNavbar}
              />
              <label htmlFor="right-navbar" className="checkbox-label">
                Right Navbar
              </label>
            </div>
          </div>
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)
export default ConfigurationController
