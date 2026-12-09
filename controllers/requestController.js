import requestService from "../services/requestService.js";

const createdRequest = async (req, res, next) => {
    try {
        const matchId = req.params.id;
        const request = await requestService.createdRequest({
            ...req.body,
            matchId,
            applicantId: req.user.id || req.user._id,
        });

        res.status(201).json({
            message: "Solicitação criada com sucesso",
            data: request,
        });
    } catch (error) {
        next(error);
    }
};

const getRequest = async (req, res, next) => {
    try {
        const request = await requestService.getRequest(req.params.id)

        res.status(200).json({
            message: "Solicitação encontrada com sucesso",
            data: request
        })

    } catch (error) {
        next (error)
    }
}

const updateRequestStatus = async (req, res, next) => {
  try {
    const updatedRequest = await requestService.updateRequestStatus(
      req.params.id,
      req.body
    );

    res.status(200).json({
      message: "Status da solicitação atualizado com sucesso",
      data: updatedRequest,
    });
  } catch (error) {
    next(error);
  }
};

export default {
    createdRequest,
    getRequest,
    updateRequestStatus
};