import PasswordCodeController from './PasswordCodeController'
import StoryController from './StoryController'
import ReadingLogController from './ReadingLogController'
import Settings from './Settings'
const Controllers = {
    PasswordCodeController: Object.assign(PasswordCodeController, PasswordCodeController),
StoryController: Object.assign(StoryController, StoryController),
ReadingLogController: Object.assign(ReadingLogController, ReadingLogController),
Settings: Object.assign(Settings, Settings),
}

export default Controllers