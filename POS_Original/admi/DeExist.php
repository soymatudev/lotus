<?php

namespace Admi;

/**
 * DeExist
 *
 * @Table(name="de_exist")
 * @Entity
 */
class DeExist
{
    public function getASClassName()
    {
        return 'Admi.DeExist';
    }

    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=false)
     * @id
     */
    public $cveArt;

    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=3, nullable=false)
     * @id
     */
    public $cveAlm;

    /**
     * @var string $posici
     *
     * @Column(name="posici", type="string", length=10, nullable=false)
     * @id
     */
    public $posici;

    /**
     * @var decimal $cantid
     *
     * @Column(name="cantid", type="float", nullable=true)
     */
    public $cantid;

    /**
     * @var decimal $costo
     *
     * @Column(name="costo", type="float", nullable=true)
     */
    public $costo;

    /**
     * @var decimal $cajCam
     *
     * @Column(name="caj_cam", type="float", nullable=true)
     */
    public $cajCam;

    /**
     * @var decimal $camTar
     *
     * @Column(name="cam_tar", type="float", nullable=true)
     */
    public $camTar;
    
    /**
     * @var date $fMovto
     *
     * @Column(name="f_movto", type="date", nullable=true)
     */
    public $fMovto;
    
    /**
     * @var Integer $tocDia
     *
     * @Column(name="toc_dia", type="float", nullable=true)
     */
    public $tocDia;
    
    /**
     * @var integer $rank
     *
     * @Column(name="rank", type="float", nullable=true)
     */
    public $rank;
    
    /**
     * @var decimal $tarXdi
     *
     * @Column(name="tarxdi", type="float", nullable=true)
     */
    public $tarXdi;
    
    /**
     * @var string $status
     *
     * @Column(name="status", type="string", nullable=true)
     */
    public $status;
    
    
    /**
     * 05/02/2015 Edgar	
     * Se agregan los campos faltantes con sus getters a setters :)
     */
    
    
    /**
     * @var string $sil
     *
     * @Column(name="sil", type="float", nullable=true)
     */
    public $sil;
    
    
    /**
     * @var string $claPos
     *
     * @Column(name="cla_pos", type="string", nullable=true)
     */
    public $claPos;
    
    /**
     * @var string $clasif
     *
     * @Column(name="clasif", type="string", nullable=true)
     */
    public $clasif;
    
    
    
    /**
     * @var string $posSur
     *
     * @Column(name="pos_sur", type="string", nullable=true)
     */
    public $posSur;
    
    
    /**
     * @var string $posAsig
     *
     * @Column(name="pos_asig", type="string", nullable=true)
     */
    public $posAsig;
    
    
    

    /**
	 * @return the $claPos
	 */
	public function getClaPos() {
		return $this->claPos;
	}

	/**
	 * @return the $sil
	 */
	public function getSil() {
		return $this->sil;
	}

	/**
	 * @return the $clasif
	 */
	public function getClasif() {
		return $this->clasif;
	}

	/**
	 * @return the $posSur
	 */
	public function getPosSur() {
		return $this->posSur;
	}

	/**
	 * @return the $posAsig
	 */
	public function getPosAsig() {
		return $this->posAsig;
	}

	/**
	 * @param string $claPos
	 */
	public function setClaPos($claPos) {
		$this->claPos = $claPos;
	}

	/**
	 * @param string $sil
	 */
	public function setSil($sil) {
		$this->sil = $sil;
	}

	/**
	 * @param string $clasif
	 */
	public function setClasif($clasif) {
		$this->clasif = $clasif;
	}

	/**
	 * @param string $posSur
	 */
	public function setPosSur($posSur) {
		$this->posSur = $posSur;
	}

	/**
	 * @param string $posAsig
	 */
	public function setPosAsig($posAsig) {
		$this->posAsig = $posAsig;
	}

	/**
	 * @return the $fMovto
	 */
	public function getFMovto() {
		return $this->fMovto;
	}

	/**
	 * @return the $tocDia
	 */
	public function getTocDia() {
		return $this->tocDia;
	}

	/**
	 * @return the $rank
	 */
	public function getRank() {
		return $this->rank;
	}

	/**
	 * @return the $tarXdi
	 */
	public function getTarXdi() {
		return $this->tarXdi;
	}

	/**
	 * @return the $status
	 */
	public function getStatus() {
		return $this->status;
	}

	/**
	 * @param \Admi\date $fMovto
	 */
	public function setFMovto($fMovto) {
		$this->fMovto = $fMovto;
	}

	/**
	 * @param number $tocDia
	 */
	public function setTocDia($tocDia) {
		$this->tocDia = $tocDia;
	}

	/**
	 * @param number $rank
	 */
	public function setRank($rank) {
		$this->rank = $rank;
	}

	/**
	 * @param \Admi\decimal $tarXdi
	 */
	public function setTarXdi($tarXdi) {
		$this->tarXdi = $tarXdi;
	}

	/**
	 * @param string $status
	 */
	public function setStatus($status) {
		$this->status = $status;
	}

	/**
     * Set cveArt
     *
     * @param string $cveArt
     */
    public function setCveArt($cveArt)
    {
        $this->cveArt = $cveArt;
    }

    /**
     * Get cveArt
     *
     * @return string $cveArt
     */
    public function getCveArt()
    {
        return $this->cveArt;
    }

    /**
     * Set cveAlm
     *
     * @param string $cveAlm
     */
    public function setCveAlm($cveAlm)
    {
        $this->cveAlm = $cveAlm;
    }

    /**
     * Get cveAlm
     *
     * @return string $cveAlm
     */
    public function getCveAlm()
    {
        return $this->cveAlm;
    }

    /**
     * Set posici
     *
     * @param string $posici
     */
    public function setPosici($posici)
    {
        $this->posici = $posici;
    }

    /**
     * Get posici
     *
     * @return string $posici
     */
    public function getPosici()
    {
        return $this->posici;
    }

    /**
     * Set cantid
     *
     * @param decimal $cantid
     */
    public function setCantid($cantid)
    {
        $this->cantid = $cantid;
    }

    /**
     * Get cantid
     *
     * @return decimal $cantid
     */
    public function getCantid()
    {
        return $this->cantid;
    }

    /**
     * Set costo
     *
     * @param decimal $costo
     */
    public function setCosto($costo)
    {
        $this->costo = $costo;
    }

    /**
     * Get costo
     *
     * @return decimal $costo
     */
    public function getCosto()
    {
        return $this->costo;
    }

    /**
     * Set cajCam
     *
     * @param decimal $cajCam
     */
    public function setCajCam($cajCam)
    {
        $this->cajCam = $cajCam;
    }

    /**
     * Get cajCam
     *
     * @return decimal $cajCam
     */
    public function getCajCam()
    {
        return $this->cajCam;
    }

    /**
     * Set camTar
     *
     * @param decimal $camTar
     */
    public function setCamTar($camTar)
    {
        $this->camTar = $camTar;
    }

    /**
     * Get camTar
     *
     * @return decimal $camTar
     */
    public function getCamTar()
    {
        return $this->camTar;
    }
}