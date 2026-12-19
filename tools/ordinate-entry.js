import {Chart} from '@caelushq/ordinate/core'
import {line,bar} from '@caelushq/ordinate/series'
import {canvas} from '@caelushq/ordinate/renderers'
import {tooltip,a11y} from '@caelushq/ordinate/components'
Chart.use([line,bar,canvas,tooltip,a11y])
window.Ordinate = Chart
